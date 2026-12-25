# armature-ui: session history, one file per session

The log. `../SESSION.md` holds the state a session needs. These files hold why things are as they are, and are read only when `SESSION.md` points here, or when neither `DESIGN.md` nor a document answers a "why".

- **One file per session,** written at its close (armature-practice's `update-session.md`, step 3) and never edited after it, except by a dated note at its end.
- **Named `<date>-<name>.md`:** the local date of the close and a short name for the work.
- **Newest first** is `ls -r .claude/history/`.
