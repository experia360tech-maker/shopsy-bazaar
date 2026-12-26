# Admin and vendor API mapping

This frontend uses the documented Shopsy Bazaar Laravel API at `${VITE_API_URL}/api/v1`. The default origin is `https://shopsy-bazzar-api.onrender.com`. Requests below are authenticated with the role-specific bearer token unless marked public. The API client is in `src/lib/api.ts`.

## Authentication and account state

| Workflow | Method and path | Frontend |
| --- | --- | --- |
| Admin/vendor/customer sign in | `POST /auth/login` with `email`, `password`, `panel` | `src/routes/login.tsx` |
| Restore session and role | `GET /auth/me` | `src/components/portal/shared.tsx` |
| Sign out | `POST /auth/logout` | `src/components/portal/shared.tsx` |
| Submit vendor application | `POST /auth/vendor/register` | `src/routes/register.tsx` |
| Forgot/reset password | `POST /auth/forgot-password`, `POST /auth/reset-password` | `src/routes/forgot-password.tsx`, `src/routes/reset-password.tsx` |
| Personal profile/password | `PUT /profile`, `PUT /profile/password` | `src/components/portal/AdminPortal.tsx`, `src/components/portal/VendorPortal.tsx` |

Roles are checked in the portal route after session restore (`super_admin`/`admin` for `/admin/*`, `vendor` for `/vendor/*`). Vendor status is read from the API profile; pending and rejected accounts see the API status and rejection reason, while product/order/review screens are withheld until approved. Server-side authorization and owner scoping remain the backend's responsibility.

## Admin routes and calls

All screens are under `/admin/$section`; `/admin` is the admin sign-in route.

| Screen | API methods and paths | Notes |
| --- | --- | --- |
| Dashboard | `GET /admin/dashboard?range=…&from=…&to=…` | Metrics, optional chart series, and optional recent activity are rendered only when returned by the service. |
| Vendors | `GET /admin/vendors`, `GET /admin/vendors/{id}`, `PATCH /admin/vendors/{id}/approve`, `PATCH /admin/vendors/{id}/reject` | Rejection sends a required `reason`. Status list and pagination use API query parameters. |
| Products | `GET /admin/products`, `GET /admin/products/{id}`, `PATCH /admin/products/{id}/approve`, `PATCH /admin/products/{id}/reject` | Rejection sends a required `reason`; preview uses the returned image, variant, SKU and vendor fields. |
| Categories | `GET/POST /admin/categories`, `GET/PUT/PATCH/DELETE /admin/categories/{id}` | Create/edit sends documented `name`, `description`, `parent_id`, `image`, `is_active`, and `sort_order` fields. Deactivation uses a PATCH. |
| Coupons | `GET/POST /admin/coupons`, `GET/PUT/PATCH/DELETE /admin/coupons/{id}` | Sends percentage/fixed type, amount, eligibility, usage limits, validity and active state. Storefront checkout already previews and places orders through the same API coupon rules. |
| Customers | `GET /admin/customers`, `GET /admin/customers/{id}`, `PATCH /admin/customers/{id}/status` | Search/status/pagination; blocking is confirmed because the API revokes sessions. Detail displays the API's order history. |
| Orders | `GET /admin/orders`, `GET /admin/orders/{id}`, `GET /admin/orders/{id}/invoice`, `PATCH /admin/orders/{id}/payment`, `PATCH /admin/orders/{id}/vendor-orders/{vendorOrder}/status` | Fulfillment controls use each vendor part's `allowed_next_statuses`. COD is marked paid only after an explicit collection confirmation. Invoice is fetched as an authenticated blob. |
| Returns/refunds | `GET /admin/returns`, `PATCH /admin/returns/{id}` | Approve/reject requests. The `refunded` transition requires an external payment receipt reference and confirmation; it records a refund already paid and does not move money. |
| Review moderation | `GET /admin/reviews`, `PATCH /admin/reviews/{id}/status`, `DELETE /admin/reviews/{id}` | Publishes/hides or permanently deletes persisted reviews. |
| Reports | `GET /admin/reports/{sales,products,vendors,customers,coupons,inventory}`, `GET …?format=csv` | Date range and documented `group_by` are sent to the report endpoint. CSV is downloaded from the response blob. |
| Settings and health | `GET/PUT /admin/settings/latest-arrivals`, public `GET /health` | Duration is validated to whole numbers from 1 through 365 days. Health reflects the actual API response. |
| Profile | `GET /auth/me`, `PUT /profile`, `PUT /profile/password` | Profile update uses documented first/last-name fields; email is read-only. |

## Vendor routes and calls

All screens are under `/vendor/$section`; `/vendor` is the vendor sign-in route.

| Screen | API methods and paths | Notes |
| --- | --- | --- |
| Dashboard | `GET /vendor/dashboard?range=…&from=…&to=…` | Renders returned subtotals, refunds, status counts, active products, low-stock count and daily subtotals. Revenue is not labeled as payout/earnings. |
| Product list/form | `GET/POST /vendor/products`, `GET/PUT/PATCH/DELETE /vendor/products/{id}` | Uses live public categories and documented product/variant fields. Each size/color option is a distinct product with its own SKU and product ID. |
| Product images | `POST /vendor/products/{id}/images`, `PATCH /vendor/products/{id}/images/{image}/primary`, `DELETE /vendor/products/{id}/images/{image}` | Multipart `images[]`; browser checks JPG/PNG/WebP, 2 MB, 12 MP and 10,000 px edges, and documented five-per-upload/eight-per-product limits. |
| Assigned orders | `GET /vendor/orders`, `GET /vendor/orders/counts`, `GET /vendor/orders/{id}`, `PATCH /vendor/orders/{id}/status` | The API scopes results to the signed-in vendor. Controls are shown only for API-returned `allowed_next_statuses`; shipping asks for carrier and tracking. |
| Review replies | `GET /vendor/reviews`, `PUT /vendor/reviews/{id}/reply`, `DELETE /vendor/reviews/{id}/reply` | Reply is required and capped at 1,000 characters. |
| Profile/password | `GET /auth/me`, `PUT /profile`, `PUT /profile/password` | Personal first/last names can be edited; business and tax fields are displayed read-only because the documented profile update only supports personal names. |

## Errors and verification boundary

`src/lib/api.ts` sends JSON or multipart bodies, attaches bearer tokens, clears the active session on 401, surfaces server messages and 422 field errors, and includes `Retry-After` for 429 responses. 404 and 5xx responses receive service-specific recovery text. Writes are not retried automatically.

The endpoint mapping is based on the provided `/Users/admin/Downloads/API.md` and the reference repository's `API_COVERAGE.md`. The deployed API did not return a response to a read-only health request from this workspace, so no protected operation, persistence behavior, authorization policy, or live response shape is marked as verified here.
