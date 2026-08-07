# CMS migration

Keep page components dependent on `getContent()` and its returned shape. To move to Sanity, Payload, Contentful, Strapi, Hygraph, or WordPress, replace the locale adapter inside `content/provider.ts` with a CMS-backed implementation that returns the same `SiteContent` contract.

Do not make components fetch a CMS directly. Product price, inventory, and orders remain outside this editorial migration.
