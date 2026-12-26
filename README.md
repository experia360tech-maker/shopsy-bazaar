# Shopsy Bazaar

**Live project:** https://prernaingale501-bit.github.io/shopsy-bazaar/

## Marketplace API

The storefront uses the Shopsy Bazaar API at [shopsy-bazzar-api.onrender.com](https://shopsy-bazzar-api.onrender.com/). Set `VITE_API_URL` to the backend origin when building for another environment; the frontend adds `/api/v1` automatically. See [.env.example](.env.example).

The API client in `src/lib/api.ts` covers the public, customer, vendor, and super-admin endpoints documented in the supplied API guide. Products and categories come from the API; the storefront shows an API error or empty state when the backend has no data. Customer cart, wishlist, address, checkout preview, and order placement use customer API endpoints. Sign in from the storefront header using the correct Customer, Vendor, or Super admin panel. Credentials are entered at runtime and are not stored in the repository.
