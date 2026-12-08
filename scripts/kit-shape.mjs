#!/usr/bin/env node
// The kit's shape check as one step of this repo's gate (claude-kit R7; the `lessons` skill, §1, step 5).
//
// A copy of claude-kit/templates/tooling/kit-shape.mjs. Change it there: the shape check says when a
// repo's copy differs. It runs ~/Projects/claude-kit/tooling/project-shape.py on this repo with --strict
// and exits with its status, so the gate fails on what every project is held to: a Profile key or a home
// that is missing, a CLAUDE.md past its size rule, a lesson with no home, a roadmap without its sections.
//
// Where the kit is not on the machine (a CI runner, a clone on a machine that has no kit), it says so and
// passes: the floor is held wherever the work is done, and CI runs the project's own steps.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, parse, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// the repo is the nearest folder above this file that holds a CLAUDE.md, wherever the gate was started from
let repo = dirname(fileURLToPath(import.meta.url));
while (!existsSync(join(repo, 'CLAUDE.md')) && repo !== parse(repo).root) repo = dirname(repo);
if (!existsSync(join(repo, 'CLAUDE.md'))) {
  console.error('FAIL   the kit\'s shape check: no CLAUDE.md above ' + fileURLToPath(import.meta.url));
  process.exit(1);
}

const tool = join(homedir(), 'Projects', 'claude-kit', 'tooling', 'project-shape.py');
if (!existsSync(tool)) {
  console.log('skip   the kit\'s shape check: claude-kit is not on this machine (~/Projects/claude-kit)');
  process.exit(0);
}

// Each run of the check is recorded where git keeps what it never tracks (the repo's own git folder): the time,
// the commit in hand, the status, a line a run. A session reads when the step last ran here; the file is never a
// change, a commit or a conflict, and it is this machine's alone. A run that cannot be recorded is still a run.
function record(status) {
  try {
    // from a git hook or a linked worktree, git's own variables would point this call at the caller's repo
    const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE'].includes(k)));
    const g = spawnSync('git', ['-C', repo, 'rev-parse', '--git-path', 'kit-shape-run', 'HEAD'], { encoding: 'utf8', env });
    const [path, head] = (g.stdout || '').split(/\r?\n/);
    if (!path) return;
    const file = resolve(repo, path);
    const before = existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean) : [];
    before.push(`${new Date().toISOString()} ${/^[0-9a-f]{40,64}$/.test(head || '') ? head : 'none'} ${status}`);
    writeFileSync(file, before.slice(-50).join('\n') + '\n');
  } catch {
    // nothing: the step's status is the check's own
  }
}

// `python` first: on Windows `python3` opens the Store. A Mac has no `python`, so the second is tried there.
for (const py of ['python', 'python3']) {
  const r = spawnSync(py, ['-I', tool, repo, '--strict'], { encoding: 'utf8' });
  if (r.error) continue; // that name is no program on this machine
  process.stdout.write(r.stdout || '');
  process.stderr.write(r.stderr || '');
  record(r.status ?? 1);
  process.exit(r.status ?? 1);
}
console.error('FAIL   the kit\'s shape check could not run: no `python` or `python3` on the PATH');
process.exit(1);
