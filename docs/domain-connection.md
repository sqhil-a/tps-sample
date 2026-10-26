# Domain and hosting

Live site: https://thepinkstairs.org

Both the root domain and https://www.thepinkstairs.org are configured on Sites with HTTPS. GitHub stores the website source; pushing to this repository does not automatically redeploy the live site.

## Domain records

The domain remains registered with Squarespace and uses Squarespace nameservers. Current website routing:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 162.159.143.30 |
| A | @ | 172.66.3.26 |
| CNAME | www | custom-domains.chatgpt.site. |

Keep the four existing TXT ownership records for `_openai-site-verification`, `_openai-site-verification.www`, `_cf-custom-hostname`, and `_cf-custom-hostname.www`. If recreating the domain connection, use the fresh verification values supplied by Sites.

Google Workspace MX/DKIM records and the forwarding rule for info.thepinkstairs.org were preserved during launch. The root-domain Wix forwarding entry was removed. Preserve email records when changing website hosting.

## Deployment

`.openai/hosting.json` retains the current Sites project identity and declares `dist` as the static directory. It contains no credentials. Deployment uses the existing Sites source/version workflow, separate from this GitHub repository.

The site is also portable: publish the contents of `dist/` on a static host that supports directory `index.html` routing, then update the domain records to that host's supplied values. No build step, environment variables, or application backend is required.
