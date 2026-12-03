# Dependency and hosting review

Only one direct runtime dependency was added: **react-router 8.5.3**, exactly pinned. npm added its two MIT-licensed transitive dependencies, **cookie-es 3.1.1** and **@remix-run/route-pattern 0.22.1**. No animation, image, UI, test or AI SDK was installed. No existing package versions changed; npm reclassified three existing type-only records as devOptional because of Router's optional peers.

Registry metadata checked before installation: Node >=22.22.0, React/React DOM >=19.2.7 and types >=19.2.0. This checkout runs Node24.22.1, React19.3.1 and types19.3.0; CI remains Node24. Official [Declarative installation](https://reactrouter.com/start/declarative/installation) and [BrowserRouter](https://reactrouter.com/api/declarative-routers/BrowserRouter) documentation were checked. Declarative BrowserRouter uses normal URLs and browser history; no framework server or react-router-dom is needed.

Fresh npm audits after installation: **production 0 findings**; full tree **2 moderate development findings**, inherited through Storybook's docgen glob13.0.7/minimatch10.2.6. Raw advisory details and affected paths are in evidence/audit-full.json. They concern pattern processing in tooling, not shipped site code. They remain unresolved and must be accepted or addressed before final freeze; no unrelated upgrade or forced audit fix was applied.

CI keeps pinned actions, read-only contents, Node24, npm ci, Chromium setup, full coverage, both builds and final lint. It adds the self-cleaning built-site browser check and a production dependency audit. The equivalent browser command ran locally; remote CI has not run because no commit or push is authorised.

Vite dev and preview support the direct route refreshes tested here. A future static host must rewrite non-asset paths to index.html. The client Not Found view works, but a host-level HTTP404 status and deployment rewrites cannot be verified without a hosting choice. Nothing has been deployed.

Only Chromium is installed locally. Firefox, WebKit, real iOS/Android, native browser zoom and screen-reader checks are not passed by emulation; these remain explicit final-review limitations. No extra engine download was made.
