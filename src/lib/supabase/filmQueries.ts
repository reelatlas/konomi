import { supabase } from "./client";
import type { Catalog } from "./queries";
import type { LevelKey, Series, TagInfo } from "@/lib/konomi/types";

// Adapts the film partition (films / film_tags / film_tag_links, migration
// 0012) into the app's shared Series/TagInfo shapes, so useKonomi/scoring/
// the pool never know which side the data came from — the same contract
// getCatalog() gives the anime side. Two kinds of tags come out of this:
//
//   STORED   film_tags rows (kw / saga / people / studio), promoted by
//            scripts/promote-tmdb.ts with a stored min_level; their section
//            comes from the tag-rules master (kw) or their type (credits).
//   SYNTHESIZED  tags derived here from films columns — genres, reception,
//            decade, country, original language, certification — exactly
//            like the anime side synthesizes genre tags. Their level gates
//            come from adapter-config.json's banked rules (reception all
//            levels; origin/certification film buff+).
//
// NAME COLLISIONS are real and semantic: kw Era holds "1990s" (story SET in
// the 90s) while origin decade means MADE in the 90s; kw Map holds "Mexico"
// (set there) vs. the production country. Tags are name-keyed app-wide
// (slots, scoring, tagInfoByName), so synthesized origin tags get distinct,
// self-describing names ("1990s release", "made in Mexico", "in French",
// "rated R") — which also keeps them legible in a slot or on a card where
// the section context is gone. Pure display renames, tweak freely.

// TMDB image CDN. w500 posters comfortably cover the 244px card cap at 2×;
// w92 is the provider-logo size the anime-side chips render at.
const TMDB_IMG = "https://image.tmdb.org/t/p";

const MIN_LEVEL_MAP: Record<string, LevelKey> = { moviegoer: "1", "film buff": "2", cinephile: "3" };

// Credit/saga rows carry no pillar/section in the DB (null) — their pool
// home is a UI decision, assigned here via type. The category strings are
// the contract with filmDomain's section tree; change both together.
const TYPE_CATEGORY: Record<string, string> = {
  // Its own top-level "Franchise" section since the Sagas dissolve
  // (master.json sweep "sagas-dissolve", 2026-07-25): entity tags split
  // out; the 5 mechanics kw (sequel/prequel/remake/reboot/spin off) now
  // live in Style → "Lineage" via their stored master-ruled section.
  saga: "Franchise",
  actor: "People-Actors",
  director: "People-Directors",
  producer: "People-Producers",
  cinematographer: "People-Cinematographers",
  composer: "People-Composers",
  studio: "People-Studios",
};

// TMDB's original_language codes are ISO 639-1 except its Chinese split:
// "cn" = Cantonese, "zh" = Mandarin (not what Intl says). Everything else
// resolves through Intl.DisplayNames; unknown codes fall back to the code.
const LANGUAGE_OVERRIDES: Record<string, string> = { cn: "Cantonese", zh: "Mandarin" };
const languageNames = new Intl.DisplayNames(["en"], { type: "language" });
function languageName(code: string): string {
  if (LANGUAGE_OVERRIDES[code]) return LANGUAGE_OVERRIDES[code];
  try {
    return languageNames.of(code) ?? code;
  } catch {
    return code;
  }
}

// Chip-length shortenings for TMDB's longest country names — display only.
const COUNTRY_SHORTENINGS: Record<string, string> = {
  "United States of America": "USA",
  "United Kingdom": "UK",
};
const countryTagName = (c: string) => `made in ${COUNTRY_SHORTENINGS[c] ?? c}`;
const decadeTagName = (d: string) => `${d} release`;
const languageTagName = (code: string) => `in ${languageName(code)}`;
const certTagName = (cert: string) => `rated ${cert}`;

// The films columns every consumer adapts. getFilmCatalog selects all of
// them with the links embedded; recommend_films (migration 0013) returns
// the same set plus the linked keys as a flat array; getFilmTags reads only
// the RawFilmSynthRow subset.
export interface RawFilmRow {
  tmdb_id: number;
  title: string;
  year: number | null;
  runtime: number | null;
  rating: number | null;
  genres: string[] | null;
  reception: string[] | null;
  certification: string | null;
  original_language: string | null;
  countries: string[] | null;
  decade: string | null;
  saga_name: string | null;
  overview: string | null;
  poster_path: string | null;
  watch_providers: { name: string; logo_path: string | null }[] | null;
  watch_link: string | null;
}

// The columns the synthesized tags are derived from — all a tag list needs
// from the films table, so the page can count them without the links join.
type RawFilmSynthRow = Pick<RawFilmRow, "genres" | "reception" | "certification" | "original_language" | "countries" | "decade">;

// PostgREST resource embedding (film_tag_links -> film_tags), the shape
// the full catalog fetch gets its linked keys in.
interface RawFilmRowWithLinks extends RawFilmRow {
  film_tag_links: { film_tags: { key: string } | null }[] | null;
}

interface RawFilmTagRow {
  key: string; // stable typed identity: person:actor:1032, saga:645, studio:2, kw:heist
  type: string;
  name: string;
  section: string | null;
  film_count: number;
  min_level: string;
}

const PAGE = 500;

// Count the table once, then fetch the pages CONCURRENTLY in bounded waves
// — the pages are independent range reads over a stable ORDER BY, so fully
// serializing them was pure wasted wall-clock (measured: the sequential
// version's ~33 dependent round trips dominated /film's load, worst in dev
// where nothing caches the route). Bounded, not unbounded: firing all 18
// film pages at once hit Postgres statement timeouts (each page joins the
// 177k-row links table — measured, not theoretical), so waves of
// PAGE_CONCURRENCY keep the DB comfortably inside its limits while still
// collapsing the latency. Pages land in index order either way, so the
// result is exactly as ordered as the sequential loop's was.
const PAGE_CONCURRENCY = 5;

async function fetchAllPaged<T>(table: string, select: string, orderCol: string, pageSize: number): Promise<T[]> {
  const { count, error: countError } = await supabase.from(table).select(orderCol, { count: "exact", head: true });
  if (countError || count === null) {
    throw new Error(`Failed to count ${table} from Supabase: ${countError?.message ?? "no count returned"}`);
  }
  const pageCount = Math.ceil(count / pageSize);
  const fetchPage = (i: number) =>
    supabase
      .from(table)
      .select(select)
      .order(orderCol)
      .range(i * pageSize, i * pageSize + pageSize - 1)
      .then(({ data, error }) => {
        if (error) throw new Error(`Failed to load ${table} from Supabase: ${error.message}`);
        return (data ?? []) as T[];
      });
  const pages: T[][] = [];
  for (let start = 0; start < pageCount; start += PAGE_CONCURRENCY) {
    const wave = await Promise.all(
      Array.from({ length: Math.min(PAGE_CONCURRENCY, pageCount - start) }, (_, j) => fetchPage(start + j)),
    );
    pages.push(...wave);
  }
  return pages.flat();
}


// The raw column values a film's synthesized ids come from, normalized
// once here so membership (adaptFilmRow) and the tag counts (buildFilmTags)
// read the SAME values and can't drift: nulls become empties, and
// certification is trimmed — one raw row carries "PG-13 " with a trailing
// space, the same class of raw-data quirk the promote script trims on
// keywords. recommend_films (0013) mirrors these exact normalizations.
function synthValues(row: RawFilmSynthRow) {
  return {
    genres: row.genres ?? [],
    reception: row.reception ?? [],
    decade: row.decade || null,
    countries: row.countries ?? [],
    language: row.original_language || null,
    cert: row.certification?.trim() || null,
  };
}

// One film row -> the shared Series shape. `linkedKeys` are the film's
// film_tags.key values, however the caller got them (the embedded join in
// getFilmCatalog, the tag_keys array from recommend_films) — the one place
// a film's membership ids are minted, so the page query and the pool route
// agree by construction.
export function adaptFilmRow(row: RawFilmRow, linkedKeys: string[]): Series {
  const v = synthValues(row);
  // Synthesized membership IDS for this film (Phase 3a) — they join
  // `tags` so scoring matches them exactly like stored tags.
  const synthesized: string[] = [];
  for (const r of v.reception) synthesized.push(`tmdb-synth:reception:${r}`);
  if (v.decade) synthesized.push(`tmdb-synth:decade:${v.decade}`);
  for (const c of v.countries) synthesized.push(`tmdb-synth:country:${c}`);
  if (v.language) synthesized.push(`tmdb-synth:language:${v.language}`);
  if (v.cert) synthesized.push(`tmdb-synth:cert:${v.cert}`);

  return {
    id: `tmdb:${row.tmdb_id}`,
    title: row.title,
    year: row.year,
    eps: null,
    // Set-dedupe: one person credited in multiple roles on the SAME film
    // (Tom Six directs AND produces) links two same-named tags, and the
    // duplicate name reaching the card's tag row was a real React
    // duplicate-key error (confirmed live). A film's tag list is
    // conceptually a set; scoring (includes-based) is unaffected.
    tags: [...new Set([...linkedKeys.map((k) => `tmdb-tag:${k}`), ...synthesized, ...v.genres.map((g) => `tmdb-genre:${g}`)])],
    coverImageUrl: row.poster_path ? `${TMDB_IMG}/w500${row.poster_path}` : null,
    genres: v.genres,
    // ×10: TMDB's 0-10 vote_average onto the shared 0-100 scale — see
    // Series.averageScore in types.ts.
    averageScore: row.rating != null ? Math.round(row.rating * 10) : null,
    description: row.overview,
    // Every provider links to the film's one JustWatch-powered TMDB watch
    // page (per-provider deep links aren't in the data) — the chips are
    // "what's streaming it", the click goes to the picker. icon stays
    // null DELIBERATELY: the chip renders icons as a CSS alpha-mask
    // (built for AniList's transparent white-glyph PNGs — see
    // ResultCard's own comment), and TMDB provider logos are opaque
    // JPGs, which mask to a solid square. Label-only chips until a
    // plain-<img> render mode is worth adding; the logo URL would be
    // `${TMDB_IMG}/w92${p.logo_path}` when it is.
    streamingServices: row.watch_link
      ? (row.watch_providers ?? []).map((p) => ({
          name: p.name,
          url: row.watch_link as string,
          icon: null,
          color: null,
        }))
      : [],
    runtimeMin: row.runtime,
    certification: v.cert,
    sagaName: row.saga_name,
  };
}

// The side's whole TagInfo list: stored film_tags rows plus the tags
// synthesized from films columns, counted over every film.
function buildFilmTags(tagRows: RawFilmTagRow[], films: RawFilmSynthRow[]): TagInfo[] {
  const storedTags: TagInfo[] = tagRows.map((t) => ({
    id: `tmdb-tag:${t.key}`, // minted from the DB key, never the display name (THE IDENTITY CONTRACT, types.ts)
    name: t.name,
    // kw rows carry their master-ruled section; credit/saga rows carry
    // null and get their home from their type.
    category: t.type === "kw" ? t.section : (TYPE_CATEGORY[t.type] ?? null),
    seriesCount: t.film_count,
    avgRank: null,
    isGenre: false,
    minLevel: MIN_LEVEL_MAP[t.min_level] ?? "3",
  }));

  // Synthesized-tag film counts, accumulated in one pass.
  const counts = {
    genre: new Map<string, number>(),
    reception: new Map<string, number>(),
    decade: new Map<string, number>(),
    country: new Map<string, number>(),
    language: new Map<string, number>(),
    cert: new Map<string, number>(),
  };
  const bump = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  for (const row of films) {
    const v = synthValues(row);
    for (const r of v.reception) bump(counts.reception, r);
    if (v.decade) bump(counts.decade, v.decade);
    for (const c of v.countries) bump(counts.country, c);
    if (v.language) bump(counts.language, v.language);
    if (v.cert) bump(counts.cert, v.cert);
    for (const g of v.genres) bump(counts.genre, g);
  }

  // Synthesized TagInfo entries. Level gates per adapter-config.json:
  // reception ships at every level (moviegoer included); origin +
  // certification are film buff+ ("1" would be the one-line change).
  // Synth ids come from the RAW stable value (reception key, decade
  // string, ISO country/language code, cert) — display renames (decadeTagName
  // & co.) stay free to change without breaking identity.
  const synthTags: TagInfo[] = [
    ...[...counts.reception.entries()].map(([name, n]) => tagInfo(`tmdb-synth:reception:${name}`, name, receptionCategory(name), n, "1")),
    ...[...counts.decade.entries()].map(([d, n]) => tagInfo(`tmdb-synth:decade:${d}`, decadeTagName(d), "Origin-Decade", n, "2")),
    ...[...counts.country.entries()].map(([c, n]) => tagInfo(`tmdb-synth:country:${c}`, countryTagName(c), "Origin-Country", n, "2")),
    ...[...counts.language.entries()].map(([c, n]) => tagInfo(`tmdb-synth:language:${c}`, languageTagName(c), "Origin-Language", n, "2")),
    ...[...counts.cert.entries()].map(([c, n]) => tagInfo(`tmdb-synth:cert:${c}`, certTagName(c), "Origin-Rated", n, "2")),
  ];

  // Genres mirror the anime convention exactly: isGenre: true short-circuits
  // every level check (wt-100, always visible), category null.
  const genreTags: TagInfo[] = [...counts.genre.entries()].map(([name, count]) => ({
    id: `tmdb-genre:${name}`,
    name,
    category: null,
    seriesCount: count,
    avgRank: null,
    isGenre: true,
  }));

  // NO name-merge (removed in Phase 3a of THE IDENTITY CONTRACT,
  // types.ts): distinct DB entities sharing a display name — two actors
  // both named "Michael Gough", the De Laurentiis producers, regional
  // "Netflix" company records — are now distinct selectables with their
  // own ids, counts, and memberships. Expected behavior change, ruled and
  // documented: one chip no longer unions same-named entities/roles, so
  // selecting actor-De Niro matches only his acting credits. Identical
  // display names within one sub-tab are a KNOWN interim state until the
  // multi-role/disambiguation UX (Phase 3b, DESIGN_SYSTEM/app-shell.md parking lot).
  return [...storedTags, ...synthTags, ...genreTags].sort((a, b) => a.name.localeCompare(b.name));
}

const FILM_TAG_SELECT = "key, type, name, section, film_count, min_level";
const FILM_SYNTH_SELECT = "genres, reception, certification, original_language, countries, decade";

// What /film ships now: the tag list and the film count, with no series
// and no film_tag_links join — the join (18 pages × a 177k-row table) was
// the slow, heavy part of the full fetch, and the page no longer needs
// memberships since recommend_films scores in the database. The synth tags
// still need every film's columns for their counts; that is a flat 8.5k-row
// read of six small columns.
export async function getFilmTags(): Promise<{ tags: TagInfo[]; total: number }> {
  const [tagRows, films] = await Promise.all([
    fetchAllPaged<RawFilmTagRow>("film_tags", FILM_TAG_SELECT, "id", 1000),
    fetchAllPaged<RawFilmSynthRow>("films", `tmdb_id, ${FILM_SYNTH_SELECT}`, "tmdb_id", 1000),
  ]);
  return { tags: buildFilmTags(tagRows, films), total: films.length };
}

// The full catalog, memberships included — the shape the anime side's
// getCatalog() gives. No longer on the page's path (see getFilmTags); kept
// for scripts and for the server-vs-client scoring cross-check.
export async function getFilmCatalog(): Promise<Catalog> {
  // Stored tags (~15k rows) and films-with-linked-tag-names (the anime-side
  // resource-embedding pattern) — the two fetches are independent of each
  // other too, so they also run concurrently. film_count/min_level are
  // already computed by the promote script, so no client-side stat pass is
  // needed the way the anime side derives seriesCount/avgRank.
  const [tagRows, rows] = await Promise.all([
    fetchAllPaged<RawFilmTagRow>("film_tags", FILM_TAG_SELECT, "id", 1000),
    // Ordered by tmdb_id, not title: range pagination needs a UNIQUE sort
    // column or rows can straddle page boundaries on ties (duplicate
    // titles genuinely exist — remakes), silently duplicating/dropping
    // films. Series order doesn't matter downstream (scorePool shuffles).
    fetchAllPaged<RawFilmRowWithLinks>(
      "films",
      "tmdb_id, title, year, runtime, rating, genres, reception, certification, original_language, countries, decade, saga_name, overview, poster_path, watch_providers, watch_link, film_tag_links(film_tags(key))",
      "tmdb_id",
      PAGE,
    ),
  ]);

  const series: Series[] = rows.map((row) =>
    adaptFilmRow(
      row,
      (row.film_tag_links ?? []).map((l) => l.film_tags?.key).filter((k): k is string => Boolean(k)),
    ),
  );

  return { series, tags: buildFilmTags(tagRows, rows) };
}

function tagInfo(id: string, name: string, category: string, seriesCount: number, minLevel: LevelKey): TagInfo {
  return { id, name, category, seriesCount, avgRank: null, isGenre: false, minLevel };
}

// Reception splits into two sub-tabs (user, 2026-07-24): the money tags vs
// everything about how the film was received/regarded. The six box-office
// tags are the closed banked set (per adapter-config stacking rules: the
// four ROI bands are mutually exclusive; blockbuster/big-budget stack) —
// any FUTURE reception tag lands in Impact unless added here.
const BOX_OFFICE_RECEPTION = new Set(["blockbuster", "big-budget", "mega-roi", "hit", "broke-even", "flop"]);
const receptionCategory = (name: string) => (BOX_OFFICE_RECEPTION.has(name) ? "Reception-Box office" : "Reception-Impact");
