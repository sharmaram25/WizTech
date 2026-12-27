# Roadmap

Goal: a store that a prospective client can open on a phone or a laptop, shop in from start to finish, and then see run from the admin side.

Each phase ends with a working app.

| Phase | Delivers | Status |
| --- | --- | --- |
| 0. Foundation | Firebase removed, Supabase accounts and roles, old files cleaned out | Done |
| 1. Catalogue | Products, categories, reviews and search. Store settings for rebranding. Permissions enforced in the database and the app | Done |
| 1b. Redesign and content | New design, journal, careers, community, saved bags, admin area with store figures, sample people, prices in rupees. MongoDB and the old server removed | Done |
| 1c. Feel and speed | 85 products, live on Cloudflare. Every tab works from every open panel, taps are never lost, undo and in-app questions, faster pages | Done |
| 1d. A real shop | About and Help pages, wishlist, delivery day by PIN code, loading screens in the shape of the page | Done |
| 1e. A wider shop | Kitchen, furniture, travel, rides, music and fitness: 117 products in 16 departments. Eight customers who run small businesses, their posts and five new stories. No words run into each other at any window size | Done |
| 2. Checkout | Server-priced orders, stock control, test-mode payments, order history | Next |
| 3. Admin | Orders, product image upload, sales figures | |
| 4. Mobile | Installable web app, Android and iOS builds from the same code, offline handling | |
| 5. Launch | Resettable demo accounts, search-engine tags, automated tests, own domain | |

## Known gaps

- Checkout saves no order and takes no payment.
- Job applications are stored for staff to read, but no email is sent.
- Product photos are web addresses. There is no upload yet.
