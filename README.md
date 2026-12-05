# Joy for Books operations

This is the Joy for Books operations app (titles, inventory, school requests, visits, intake).

## Copy env values

Copy `.env.example` to `.env.local`. Fill in the Convex and Clerk values.

## Install dependencies

```
npm install
```

## Run the app

Start Convex in one terminal.

```
npx convex dev
```

Start the Next.js app in another terminal.

```
npm run dev
```

## Run checks

```
npm test
npm run typecheck
npm run lint
```

## Import Notion data

Notion import is shaped JSON plus a counts CSV. The app does not call the Notion API. Map a local J4B Data Hub dump to `notion.json`, then dry-run. The [launch and maintenance guide](docs/operations/launch-and-maintenance.md) covers Notion MCP access, request dispositions, and apply.

```
npx tsx scripts/export-notion.ts --dump dump.json --out notion.json
npx tsx scripts/import-notion.ts --export notion.json --counts counts.csv
```

## Cut over to production

Staff pages need a Clerk session. Seed each trusted identity with `staff:seedStaff` as shown in the [launch and maintenance guide](docs/operations/launch-and-maintenance.md).

`/request-books` is an unlisted public path for school-visit reservations. Staff mint a one-use invitation per school from **Schools**; without that link, the page cannot reserve copies. Do not put it on Squarespace; `/freebooks` is a different program (classroom shipping application). While that cycle is open, hold combinotion closed. New deployments still default to paused: reconcile shelf counts with the inventory ledger first, then open (or hold closed again) under Settings → Operating controls. The [launch and maintenance guide](docs/operations/launch-and-maintenance.md) covers the freeze, invitations, the email template, reconcile steps, and how to close requests.
