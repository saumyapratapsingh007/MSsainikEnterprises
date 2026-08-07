# Content architecture

`content/` contains marketing and editorial copy only. UI pages call `getContent()` from `content/provider.ts`; they must not import individual content modules. This keeps component contracts stable when a CMS replaces local files.

Business records such as product price, stock, orders, and categories stay in `data/` and flow through their own services. Do not put pricing or inventory in `content/`.

The default English content is assembled in `content/en/index.ts`. Hindi content can be added in `content/hi/` and registered in the provider without changing page components.
