#!/usr/bin/env python3 -I
"""Proof that the reshaped AGENTS.md holds the original's words, unchanged and in order (kit testing T84).

Knows nothing of the script that wrote the copy. It finds the first block's marker in the copy, takes everything
from that line on, and compares it with the original byte for byte; what stands above the marker is what the shape
added, and it is printed so it can be read. The original is read from git or from a path.

    python3 -I prove-index.py <the copy> <the original: a path, or a git revision as rev:path>
"""
import hashlib, subprocess, sys

copy = open(sys.argv[1], "rb").read()
src = sys.argv[2]
if ":" in src and not src.startswith("/"):
    orig = subprocess.run(["git", "show", src], capture_output=True, check=True).stdout
else:
    orig = open(src, "rb").read()
first = b"<!-- BEGIN:"
at = copy.find(first)
if at < 0 or (at and copy[at - 1:at] != b"\n"):
    sys.exit("FAIL  the copy has no block marker at the start of a line")
added, kept = copy[:at], copy[at:]
print(f"original: {len(orig):,} bytes, {orig.count(bytes([10])):,} lines, sha256 {hashlib.sha256(orig).hexdigest()[:16]}")
print(f"copy:     {len(copy):,} bytes = {len(added):,} added above the first block + {len(kept):,} kept")
if kept != orig:
    n = next((i for i, (a, b) in enumerate(zip(kept, orig)) if a != b), min(len(kept), len(orig)))
    sys.exit(f"FAIL  the copy's blocks differ from the original at byte {n}")
if first in added or b"<!-- END:" in added:
    sys.exit("FAIL  a block marker stands in what was added")
print(f"held byte for byte: {len(orig):,} of {len(orig):,} bytes, in order; nothing added inside or after the blocks")
print("added, above the first block:")
print(added.decode("utf-8"), end="")
print("ok")
