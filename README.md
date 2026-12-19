# Holloway American Grill — Restaurant Website

Next.js 16 + Tailwind 4. A scroll-story home page plus a working menu, online ordering, table reservations, a contact form with a map, and an admin panel.

## Pages

| Page | What it does |
|---|---|
| `/` | Home: burger → burger layers → steak plate scroll story, then signature dishes, story, reviews |
| `/menu` | Full menu with category filter, search and "Add to Order" |
| `/checkout` | Pickup or delivery, customer details, tax and delivery fee, then Place Order |
| `/order/[id]` | Order confirmation and live status (Received → Preparing → Ready → Completed) |
| `/reservations` | Table booking form |
| `/contact` | Contact form, Google map, address and hours |
| `/admin` | Admin panel: orders, reservations and messages |

## Run on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. Admin: http://localhost:3000/admin, password `holloway-admin`.
On your computer the data is saved in the `.data` folder.

## Go live on Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com, go to **Add New → Project** and import the repository. Keep the default settings.
3. Before you press Deploy, open **Environment Variables** and add:
   - `ADMIN_PASSWORD` = your own strong password (otherwise it stays `holloway-admin`)
4. Press **Deploy**.
5. **Connect the database** (free). Without it, orders and bookings on Vercel can disappear.
   - In your Vercel project, open **Storage → Create Database → Upstash (Redis)**, choose the free plan and connect it to this project.
   - Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` automatically.
   - Open **Deployments**, click **⋯ → Redeploy**.
6. Open `/admin`. When the yellow "No database is connected" warning is gone, the database is working.

## Change things

- **Name, address, phone, hours, tax, delivery fee:** `src/data/site.ts`
- **Dishes and prices:** `src/data/menu.ts`
- **Colours and fonts:** the top of `src/app/globals.css`
- **Images:** replace the files and keep the same names
  - `public/images/hero/burger.png`, `burger-exploded.png`, `steak-plate.png` (transparent PNG)
  - `public/images/menu/*.jpg` (square dish photos)
  - `public/images/interior.jpg`, `public/images/chef.jpg`
- **Burger layer labels:** the `LAYERS` list at the top of `src/components/HeroStory.tsx`. Change `y` (in %) to line each label up with its layer in your image.

## Payment

Customers pay when they pick up or on delivery. Online card payment (Stripe) can be added later.
