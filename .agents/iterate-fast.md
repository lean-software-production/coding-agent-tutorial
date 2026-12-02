---
description: Implement the next Todo spec iteration
---
Implement the next Todo iteration from `docs/iterations/README.md`.

Follow this process exactly:

1. Read `docs/iterations/README.md`.
2. Find the first ledger row whose status is `WIP`: someone stopped part-way, so look at what is already done and carry on from there. If there is none, take the first `Todo`.
3. If no iteration is `WIP` or `Todo`, stop and report that there is nothing to implement.
4. Read the spec linked from that row.
5. If the spec is unclear, stop and ask before editing.
6. Check the working tree and avoid touching unrelated user changes.
7. Change only that ledger row from `Todo` to `WIP` without committing it.
8. Implement only that spec. Do not start any later iteration.
9. Run `npm run build` and `npm test -- <number>`.
10. Change the same ledger row from `WIP` to `Done`.
11. Review the diff and confirm that no other ledger rows changed.
12. Commit the implementation and ledger change with message `Implement iteration <number>`.

Rules:

- Do not start more than one iteration.
- Never edit a test in `test/iterations`.
- Do not make a separate commit for the `WIP` ledger change.
- Do not commit unrelated existing changes.
- Keep the implementation scoped to the spec.
- Put every change in the file the spec's `## Where the code goes` names, and keep `src/index.ts` a short prompt loop. Before committing, check the diff: each file should do what its row says, and no file should be changed that the table does not list.
- If checks fail and you cannot fix them within the spec, stop and report the failure.
