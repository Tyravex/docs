# Panel guide migration

`panel-guides.json` records the move of 36 panel guides into this repository.
It includes each original workspace byte hash, destination path/hash and the
panel source revision used for the review. Git line-ending normalization can
change byte hashes; the original hash describes the actual local source file.

Destination files normalize CRLF to LF, rebase relative links, and add explicit
English technical-reference provenance. Configuration, plugin status and branding
references include reviewed corrections; those records set `reviewedCorrections`.
Snapshots are excluded from handbook search results but remain accessible from
the reference index. Source guides become short forwarding notes only after all
destination files have been verified.

The English handbook provides reviewed operational guidance. Its source
version catalog is separate from historical local activation records. The 21
retained panel documents are code-local architecture rules, migration plans,
validation records and their index. Their presence does not indicate an
unimplemented user feature.

Updating a technical snapshot requires reviewing its behavior, provenance and
destination checksum together. Do not silently overwrite it with an unrelated
deployment's logs, secrets or local database state.

The destination paths are relative to the repository root. Website configuration
and the reviewed source-version catalog live in `.vitepress/config/`. Migration
metadata is tooling input and is excluded from website pages and search.

Later code-local file organization is recorded in `retainedRelocations`. Original
source revisions/hashes and historical validation outcomes remain unchanged.
