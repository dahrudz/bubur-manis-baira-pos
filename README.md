# Brew & Sip POS

A Next.js (App Router) + React + Tailwind CSS refactor of the Stitch-exported
Brew & Sip cashier POS screens. All design tokens (colors, spacing, type
scale, radii) from the original exports are preserved exactly in
`tailwind.config.js`.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes

| Route               | Screen                                              |
| ------------------- | ---------------------------------------------------- |
| `/`                 | Desktop cashier terminal — active cart, live menu    |
| `/success`          | Desktop transaction success overlay                  |
| `/error`            | Desktop transaction failed overlay                    |
| `/empty`            | Desktop dashboard, empty cart state                   |
| `/loading`          | Desktop skeleton loading state                        |
| `/mobile`           | Mobile menu with floating cart summary bar            |
| `/checkout`         | Mobile checkout with numeric keypad cash entry        |
| `/mobile/empty`     | Mobile empty cart state                                |
| `/mobile/success`   | Mobile success dialog with confetti animation          |

## Structure

- `components/` — shared UI: `TopAppBar`, `SideNav`, `BottomNav`,
  `ProductCard`, `CartPanel`, `CategoryChips`, `MaterialIcon`.
- `lib/` — `menu-data.ts` (product catalog), `use-cart.ts` (cart state hook),
  `format.ts` (Rupiah formatting), `types.ts`, `utils.ts` (`cn` helper).
- `app/` — one route segment per screen, using the App Router.

The cart on `/` is fully interactive: add items from the grid, adjust
quantities, clear the cart, type a cash amount, and complete the transaction
(routes to `/success`).
