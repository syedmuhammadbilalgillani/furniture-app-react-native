# Architecture

## Pattern

The app uses Expo Router for file-based navigation and a feature-ready folder structure. Shared domain logic lives in `src`, while route files stay thin and compose reusable components.

## Data flow

- React Query owns server/cache state.
- Zustand owns client state such as auth, cart, wishlist, custom-order draft and settings.
- API contracts are typed in `src/types` and consumed through query hooks in `src/api/queries.ts`.
- Mock services simulate production responses and can be replaced with real HTTP calls through `src/api/client.ts`.

## Navigation

- `app/index.tsx`: splash decision route
- `app/(auth)`: onboarding and authentication
- `app/(tabs)`: primary customer app tabs
- `app/product/[id].tsx`: product details
- `app/orders/[id].tsx`: order details
- `app/custom-order/index.tsx`: custom manufacturing request
- `app/showroom.tsx`: showroom and appointment entry
- `app/checkout.tsx`: cart checkout

## Production hardening checklist

- Add Sentry or another crash reporting service
- Replace mock API with authenticated backend client
- Add token refresh and secure storage
- Add payment gateway SDK/server confirmation flow
- Add push notification permission flow and notification categories
- Add automated tests for stores, components and critical flows
- Add analytics events for conversion funnel
