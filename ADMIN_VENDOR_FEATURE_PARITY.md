# Admin and vendor feature parity report

The implementation follows the requested Bandra Street workflows while using Shopsy Bazaar components and tokens. It does not copy the reference branding. The table distinguishes frontend implementation from live verification: the configured API health request timed out, so no protected request or persistent mutation has been verified against the deployed backend.

## Routes

| Route | Purpose |
| --- | --- |
| `/login` | Customer sign in |
| `/admin` | Admin sign in |
| `/admin/$section` | Protected admin workspace |
| `/vendor` | Vendor sign in |
| `/vendor/$section` | Protected vendor workspace and approval gate |
| `/register?type=vendor` | Vendor application; existing customer registration remains at `/register?type=customer` |

## Admin parity

| Reference feature | Shopsy implementation | Endpoint | Frontend status | Live verification / dependency |
| --- | --- | --- | --- | --- |
| Dashboard sales/revenue, orders, customers, vendors, pending approvals and order status | `AdminPortal.tsx` → Dashboard | `GET /admin/dashboard` | Implemented from API response | Not live verified; KPI field shape depends on the response |
| Dashboard date range | `AdminPortal.tsx` → Dashboard | `GET /admin/dashboard?range=…&from=…&to=…` | Implemented | Custom range requires dates and backend acceptance |
| Sales chart and recent activity | `AdminPortal.tsx` → Dashboard | `GET /admin/dashboard` | Rendered when response includes series/activity | API may omit either data set; no synthetic entries |
| Vendor application list, status filter, pagination | `AdminPortal.tsx` → Vendors | `GET /admin/vendors` | Implemented | API query contract is used; no live response verified |
| Vendor search | `AdminPortal.tsx` → Vendors | `GET /admin/vendors?search=…` | Search field wired | Search query is not listed in the supplied API route table; confirm backend support |
| Vendor details/contact/tax/address/status | `AdminPortal.tsx` → Vendors | `GET /admin/vendors/{id}` | Implemented | Requires authorized admin response fields |
| Approve/reject vendor, mandatory reason | `AdminPortal.tsx` → Vendors | `PATCH /admin/vendors/{id}/approve`, `PATCH /admin/vendors/{id}/reject` | Implemented | Persistence and permission checks not live verified |
| Vendor suspension/reactivation | — | No documented endpoint | Not implemented | Backend contract does not document suspension; no endpoint was invented |
| Product queue/status/search/pagination and preview | `AdminPortal.tsx` → Products | `GET /admin/products`, `GET /admin/products/{id}` | Implemented | Search query support is not documented; actual supported filters need backend confirmation |
| Product approval/rejection with reason | `AdminPortal.tsx` → Products | `PATCH /admin/products/{id}/approve`, `PATCH /admin/products/{id}/reject` | Implemented | Public visibility after approval depends on backend publishing rules; not live verified |
| Category create/edit/detail/parent/active/delete | `AdminPortal.tsx` → Categories | `/admin/categories` | Implemented | Parent options are limited to returned category records; API validation controls final persistence |
| Category image upload | `AdminPortal.tsx` → Categories | `POST/PUT /admin/categories` with `image` field | Implemented as multipart file field | Upload field format/constraints need live backend verification |
| Coupon create/edit/detail/delete/eligibility/validity/usage/status | `AdminPortal.tsx` → Coupons | `/admin/coupons` | Implemented | Storefront quote/place paths already submit coupon codes to the same API; coupon validation is server-owned |
| Customer search/status/detail/order history/block/unblock | `AdminPortal.tsx` → Customers | `/admin/customers`, `/admin/customers/{id}`, `PATCH …/status` | Implemented | Blocking confirmation and API refresh included; PII access/policy not live verified |
| Order list/search/status/payment filters and pagination | `AdminPortal.tsx` → Orders | `GET /admin/orders` | Implemented | Search query support is not documented; date/status/payment are documented |
| Order detail/customer/vendor split/shipping/tracking | `AdminPortal.tsx` → Orders | `GET /admin/orders/{id}` | Implemented from returned detail | Exact response field coverage depends on backend payload |
| Allowed fulfillment transitions and manual COD collection | `AdminPortal.tsx` → Orders | `PATCH /admin/orders/{id}/vendor-orders/{vendorOrder}/status`, `PATCH /admin/orders/{id}/payment` | Implemented | Status buttons use returned `allowed_next_statuses`; no payment is initiated by this screen |
| Invoice download | `AdminPortal.tsx` → Orders | `GET /admin/orders/{id}/invoice` | Implemented | API returns authenticated HTML blob; live response not verified |
| Return list, decision, reference and restock | `AdminPortal.tsx` → Returns | `GET/PATCH /admin/returns/{id}` | Implemented | Refund record button explicitly requires external repayment; endpoint does not issue money |
| Review moderation publish/hide/delete | `AdminPortal.tsx` → Reviews | `GET /admin/reviews`, `PATCH …/status`, `DELETE /admin/reviews/{id}` | Implemented | Storefront propagation depends on API persistence |
| Sales/product/vendor/customer/coupon/inventory reports and CSV | `AdminPortal.tsx` → Reports | `GET /admin/reports/{report}`, `format=csv` | Implemented | Actual report data and supported grouping/range need live API verification |
| Latest arrivals duration 1–365 days | `AdminPortal.tsx` → Settings | `GET/PUT /admin/settings/latest-arrivals` | Implemented | Validation in UI and backend; not live verified |
| Admin profile and password | `AdminPortal.tsx` → Profile | `GET /auth/me`, `PUT /profile`, `PUT /profile/password` | Implemented for documented profile fields | Only first/last name are editable; backend response not live verified |
| API health | `AdminPortal.tsx` → Settings | `GET /health` | Implemented | Live health request timed out from this workspace |

## Vendor parity

| Reference feature | Shopsy implementation | Endpoint | Frontend status | Live verification / dependency |
| --- | --- | --- | --- | --- |
| Vendor registration fields and submission | `src/routes/register.tsx` | `POST /auth/vendor/register` | Implemented using documented fields | Application persistence/approval not live verified |
| Pending/rejected state and rejection reason | `PortalFrame` in `shared.tsx` | `GET /auth/me` | Implemented | Requires backend to return vendor status/reason |
| Approved vendor role gate | `PortalFrame` in `shared.tsx` | `GET /auth/me`; vendor endpoints | Implemented in client and enforced by API contract | Server authorization/ownership was not live tested |
| Dashboard sales/subtotal/refunds/order counts/products/low stock | `VendorPortal.tsx` → Dashboard | `GET /vendor/dashboard` | Implemented from API fields | Revenue is not represented as payout; live response not verified |
| Dashboard date ranges/chart | `VendorPortal.tsx` → Dashboard | `GET /vendor/dashboard?range=…&from=…&to=…` | Implemented | Custom date range needs backend response verification |
| Product list/search/status/pagination | `VendorPortal.tsx` → Products | `GET /vendor/products` | Implemented | Search/filter field support must match service query contract |
| Product create/edit/delete/detail/category/SKU/pricing/stock/active | `VendorPortal.tsx` → Products | `/vendor/products` and `/vendor/products/{id}` | Implemented | Backend validation and approval behavior not live verified |
| Size/color grouped variants | `VendorPortal.tsx` → Products | `POST/PUT/PATCH /vendor/products/{id}` | Implemented using one record per option and `variant_group` | Variant-group persistence not live verified |
| Image upload/gallery/primary/delete/validation | `VendorPortal.tsx` → Products | `/vendor/products/{id}/images` | Implemented with API image calls and documented client limits | Upload/storage persistence not live verified |
| Assigned order list/status counts/details/customer delivery info | `VendorPortal.tsx` → Orders | `/vendor/orders`, `/vendor/orders/counts`, `/vendor/orders/{id}` | Implemented | Vendor isolation is a server requirement and has not been live tested |
| Fulfillment status transitions, carrier and tracking | `VendorPortal.tsx` → Orders | `PATCH /vendor/orders/{id}/status` | Implemented from API `allowed_next_statuses` | Real transitions not live verified |
| Review listing and add/edit/delete reply | `VendorPortal.tsx` → Reviews | `/vendor/reviews`, `PUT/DELETE /vendor/reviews/{id}/reply` | Implemented | Storefront visibility depends on API; not live verified |
| Personal profile and password | `VendorPortal.tsx` → Profile | `PUT /profile`, `PUT /profile/password` | Personal names/password implemented | Business details are read-only because the provided profile contract only documents personal names |
| Business profile editing | — | No vendor profile edit endpoint documented | Not implemented | Backend must expose permitted vendor profile update fields before editing can be added |

## Shared behavior and dependencies

- Portals use Shopsy Bazaar design tokens, responsive sidebar navigation, breadcrumbs, status badges, tables, pagination, loading/error/empty states, retry controls and confirmation prompts.
- API errors show service messages and validation fields; 401 clears the active session, 403 blocks portal use, 404 prompts refresh, 429 includes `Retry-After`, and 5xx/network errors are shown without automatically repeating writes.
- Customer storefront styling and API-backed product/cart behavior were left in place. Coupon preview/order placement continues through `/checkout` and `/orders`, so coupon eligibility is decided by persisted backend rules.
- The API health endpoint could not be reached from the workspace (DNS lookup failed without network approval; the approved read-only request timed out). Protected workflows, live persistence, response shapes, role permissions and vendor-to-vendor isolation therefore remain **unverified**.

## Verification performed

| Check | Result |
| --- | --- |
| TypeScript (`./node_modules/.bin/tsc --noEmit`) | Passed after current portal changes |
| `git diff --check` | Passed after current portal changes |
| Production build (`npm run build`) | Passed; client/server bundles and 9 prerendered pages |
| Unit tests (`npm test -- --reporter=dot`) | Passed; 2 files, 17 tests |
| Scoped portal ESLint | Passed for changed portal, route, API and header files |
| Live API health | Timed out, no response body |
| Authenticated integration workflows | Not run; service was unreachable |
