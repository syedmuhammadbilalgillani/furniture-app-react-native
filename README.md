# LuxeCraft Furniture Customer App — Expo SDK 55

Premium furniture shopping and custom furniture ordering mobile app built with Expo Router, TypeScript, NativeWind, React Query, Zustand, React Hook Form, and Zod.

## What is included

- Splash, onboarding, authentication, OTP and forgot password screens
- Home dashboard with categories, hero banner, products, recent projects and quick actions
- Product listing with filters, grid/list modes and pull-to-refresh
- Product details with gallery, specifications, reviews and related products
- Custom furniture multi-step request flow with image upload
- Wishlist, quotes, orders, showroom, notifications, checkout and profile screens
- Feature-based architecture, reusable components, typed API layer and mock data
- Zustand stores for auth, wishlist, cart, custom order and settings
- React Query provider with offline-aware defaults
- Dark-mode-ready design system and accessible component patterns

## Run locally

```bash
npm install
npx expo start
```

For a clean Expo SDK 55 alignment, you can also run:

```bash
npx expo install --fix
npm run typecheck
npm run lint
```

## Production notes

1. Replace placeholder assets in `assets/` with real PNG files.
2. Set `EXPO_PUBLIC_API_URL` in `.env`.
3. Replace mocked functions in `src/api/mock.ts` with real backend endpoints in `src/api/client.ts`.
4. Add real Google OAuth, OTP provider, push notification credentials and payment provider before app-store submission.
5. Update `app.json` bundle IDs, EAS project ID and store metadata.

## Folder structure

```txt
app/                    Expo Router routes
src/api/                API client, queries and mock services
src/components/ui/      Reusable design-system components
src/constants/          Theme, categories and route constants
src/hooks/              Shared hooks
src/providers/          App providers
src/store/              Zustand stores
src/types/              TypeScript domain types
src/utils/              Helpers
```
