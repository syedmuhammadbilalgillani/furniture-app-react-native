# API Contract Draft

## Auth

- `POST /auth/login`
- `POST /auth/register`
- `POST /auth/otp/verify`
- `POST /auth/password/forgot`

## Products

- `GET /products?search=&category=&material=&color=&minPrice=&maxPrice=&sort=&cursor=`
- `GET /products/:id`
- `GET /products/:id/related`

## Custom Orders

- `POST /custom-orders`
- `POST /custom-orders/:id/reference-images`

## Quotes

- `GET /quotes`
- `POST /quotes/:id/accept`
- `POST /quotes/:id/reject`

## Orders

- `GET /orders`
- `GET /orders/:id`

## Showroom

- `GET /showrooms/main`
- `POST /showrooms/appointments`
