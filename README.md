# Languages

Language Transfer-style courses for reading, writing and listening, each one a
separate PWA on its own domain, all built from one shared kit.

| Course | App | Domain | Status |
| --- | --- | --- | --- |
| Bulgarian | Хайде! | bulgarian.finereli.com | live, 8 modules |
| Macedonian | Ајде! | macedonian.finereli.com | live, 8 modules |
| European Portuguese | Bora! | portuguese.finereli.com | module 1 pilot, not deployed |

## Layout

- `kit/` - everything the courses share: the React app, the Cloudflare
  Worker, the content validator and report scripts, the base D1 schema.
  See `kit/README.md`.
- `courses/<language>/` - one course: its content, language rules,
  branding, wrangler config, D1 migrations and design brief. A course has
  no app or worker code of its own.

## Commands

From the root, `npm install` once, then:

- `npm run check` - typecheck the worker and every course
- `npm test` - validate every course's content

From a course directory: `npm run dev`, `npm test`, `npm run check`,
`./deploy.sh`, `npm run db:migrate`.
