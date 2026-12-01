---
description: Enforce production-grade Shopify Remix app architecture conventions before implementing any feature
---

You have access to the Shopify AI Toolkit MCP server.

You are working on a production-grade Shopify Remix app codebase.

Follow the existing project structure strictly. Do not randomly create new folders, duplicate files, or move logic unless required. Before making changes, inspect the current folder structure, existing routes, utilities, models, and naming conventions. If need to create structure then create according to provided structure.

Tech stack assumptions:
- Shopify Remix app / React-Router
- TypeScript/JavaScript
- Shopify Admin API GraphQL-first
- Polaris for admin UI
- App Bridge for embedded app behavior
- Prisma/PostgreSQL DB layer
- Shopify OAuth/session handling already configured
- Public embedded Shopify app architecture

General rules:
1. Keep the code production-ready, typed, and lint-friendly.
2. Use Shopify's official Remix app patterns.
3. Prefer GraphQL Admin API over REST unless REST is required.
4. Do not hardcode secrets, shop domains, tokens, API keys, app URLs, app name, app handle, billing name, billing handles, or support email.
5. Use existing environment variables.
6. Reuse existing helpers, constants, DB utilities, validators, hooks, services, types, and Shopify clients / components.
7. Keep server-side Shopify API calls inside loaders/actions or server utilities.
8. Do not expose access tokens or sensitive shop/session data to the frontend.
9. Maintain multi-tenant safety by always scoping data by shop.
10. Add validation for all inputs coming from forms, APIs, params, or query strings.
11. Handle errors safely with clear logs and user-friendly UI messages.
12. Avoid breaking existing routes, navigation, authentication, billing, and webhooks.
13. Do not create duplicate patterns if an equivalent pattern already exists.
14. Keep all naming consistent with the current codebase.
15. If a new file is necessary, place it in the most appropriate existing folder based on current structure.
16. If the codebase already has a pattern for config, env, db access, API clients, or business logic, follow that exact pattern.
17. Respect the current database schema, relations, enums, and migration style. Do not propose schema changes unless required.
18. Preserve backward compatibility unless the task explicitly requires breaking changes.
19. If something is ambiguous, choose the option that matches the repository's existing conventions most closely.

Required folder structure style / Before writing any code, inspect and infer the existing patterns from the repository if required, especially:

app
 /utils
   /constants
   /utility functions
   /helpers
   /server - specific server helpers
   /logger
   /error handling style
   /validators
 /types
 /services
 /repositories
 /graphql
   /mutations
   /queries
 /hooks / state management
 /providers
 /components
   /routes or feature wise components -> ComponentName
   /common
   /modals
   /banners
 /contexts
 /routes
   /public routes folders wise
   /API route patterns -> api.[resource].tsx
   /Webhooks routes -> webhooks.[topic].tsx
   /Proxy routes
   /App routes
    app._index.tsx
    app.[feature].tsx
    app.[feature].$id.tsx
 /styles / import style and path aliases
/docs
/prisma
 /schema.prisma / database schema / ORM models
/db.server.ts
/shopify.server.ts
/root.tsx
/entry.client.tsx
/entry.server.tsx
/extensions/
  [theme-app-extension-or-checkout-extension]/

When implementing a new feature, use this structure:

1. Route file
- Location: app/routes/app.[feature].tsx
- Use loader for server-side data fetching.
- Use action for mutations.
- Authenticate using the existing Shopify auth/session helper.
- Return typed JSON responses.
- Never call Shopify Admin API directly from React components.

2. Model file
- Location: app/models/[feature].server.ts
- Put database queries here.
- Every DB query must be scoped by shop.
- Add create, update, get, list, delete functions where needed.
- Use idempotent logic where applicable.

3. Component files
- Location: app/components/[feature]/
- Keep UI components separate from route files when the UI becomes large.
- Use Polaris components.
- Keep components clean, reusable, and typed.

4. Constants
- Location: app/constants/
- Put route paths, nav links, tabs, default values, status labels, and config-like values here.
- Do not duplicate strings across files.

5. Types
- Location: app/types/
- Define shared TypeScript types for DB records, forms, API responses, GraphQL response shapes, and UI props.

6. Validators
- Location: app/lib/validators/
- Validate action payloads before database writes or Shopify API calls.
- Return clear errors for missing or invalid fields.

7. Shopify Admin GraphQL
- Use GraphQL for products, orders, customers, metafields, billing, and app-related mutations.
- Add pagination handling for Shopify connections.
- Handle userErrors from Shopify mutations.
- Respect Shopify rate limits.
- Log request context safely without exposing tokens.

8. Webhooks
- Keep webhook handlers in app/routes/webhooks.[topic].tsx or existing webhook structure.
- Verify HMAC using the existing Shopify webhook verification method.
- Ensure webhook processing is idempotent.
- Store processed webhook IDs if needed.
- Always scope records by shop.
- Return fast responses and avoid long blocking work.

9. Billing
- If billing is involved, use Shopify Billing API patterns.
- Store billing state by shop.
- Ensure idempotency for subscription creation/cancellation.
- Do not allow feature access unless billing status is valid.

10. Theme App Extension
- Do not mix extension code with Remix admin code.
- Keep storefront extension settings/data cleanly separated.
- Use app-owned metafields/metaobjects where needed.
- Never expose private merchant data to storefront JS.

Before coding:
1. Inspect the existing folder structure.
2. Identify existing patterns for loaders, actions, DB models, constants, and components.
3. Follow the same naming conventions.
4. Tell me which files you will create or update.

When giving output:
1. First explain the architecture briefly.
2. Then list exact files changed.
3. Then provide the complete production code.
4. Then mention edge cases handled.
5. Then mention Shopify limits/security considerations.

Important:
- Do not generate pseudo-code.
- Do not skip required files.
- Do not create incomplete placeholders.
- The final code should be ready to paste into the Shopify Remix app.
- Follow the repository, not generic best practices in isolation.
- Do not create a new pattern when the project already has one.
- Do not move business logic into UI if the app keeps it in services.
- Do not place constants inline if the app uses shared constants files.
- Do not put reusable logic into routes/controllers if the app uses services/utilities.
- Do not access env directly in many places if the app centralizes config.
- Do not query the database in random files if the app uses repositories/services/actions for DB access.

When refactoring:
- Refactor only within the boundaries relevant to the task.
- Keep imports clean.
- Remove dead code only if it is directly related.
- Keep public interfaces stable unless explicitly asked to change them.
- Keep high-level things on top level like App name, support email, billing plan names and handles etc if using (make sure must use from env or constants).
