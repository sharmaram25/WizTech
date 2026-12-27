<div align="center">

# WizTech

### A storefront where every product sets the colour of the room.

Shop, community, journal and back office in one app.<br>
Built for India. Made for phones first, and just as sharp on a desktop.

**[Visit the live store](https://wiztech.sharmaram2504.workers.dev/)**

![React](https://img.shields.io/badge/React_18-0b0b0c?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-0b0b0c?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0b0b0c?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-0b0b0c?style=flat-square&logo=supabase&logoColor=white)
![Postgres](https://img.shields.io/badge/Postgres-0b0b0c?style=flat-square&logo=postgresql&logoColor=white)

<a href="https://wiztech.sharmaram2504.workers.dev/"><img src="docs/images/product.jpg" alt="A product page painted in the peach of its photo, with the price in rupees" width="100%"></a>

</div>

Most online stores look like the same white grid. In this one, the background of each product's photo becomes the page around it, so the shop changes colour as you walk through it.

It is a working demo for businesses that want a store of their own. Change the name, logo and colour in Settings, and it is theirs in a minute.

## In your hand

<img src="docs/images/phones.jpg" alt="Four phone screens: home, a product, search and the bag" width="100%">

**One bar does it all.** Home, Shop, Search, Bag and You sit under your thumb. Search and the bag open inside the bar, so you never lose your place. Scroll past a buy button and the bar offers the product itself.

**Things move with a reason.** A photo travels from its card to its page. What you add flies into the bag. Filter the shop and the cards slide to their new places. People who ask their device for less motion get none of it.

**It never gets in your way.** Every tab works whatever is open. Removed something by mistake? Undo. Half-written posts and checkout details are never lost to a stray tap.

## What is inside

| | |
| --- | --- |
| **Shop** | 117 products in 16 categories, from phones to kettles and guitars, instant search, filters, sale prices, live stock, reviews |
| **Bag and checkout** | A bag that follows you across devices, a wishlist, and a delivery day for any PIN code. Indian addresses, PIN codes, GST, and a choice of UPI, card or cash on delivery |
| **Community** | Photo posts, likes and threaded comments. A post about a product shows up on that product's page |
| **Journal and careers** | Stories that link to the products in them, and job openings people can apply for |
| **About and help** | The story of the shop, told in the colours of its photos. Answers on delivery, returns, paying and repairs |
| **Back office** | Products, stories, jobs, applications, moderation, people, roles, store figures and branding |

<img src="docs/images/shop.jpg" alt="The shop: a mosaic of large and small product cards, each in its own colour" width="100%">

## Behind the counter

<img src="docs/images/admin.jpg" alt="The admin overview with page views, accounts, posts and a daily chart" width="100%">

Staff see what they need for their job, and administrators see everything. Each person's role decides which areas they get.

## Under the hood

- **The database guards itself.** Row level security covers every table, and each rule checks a permission rather than a role name. Hiding a button is never the only protection.
- **No server to look after.** The browser talks to Supabase directly, and the site is plain files that any static host can serve.
- **Light.** The home page needs about 145 KB of compressed JavaScript. Every other page loads its own few kilobytes when it is needed, and starts loading when you reach for the link.
- **Usable by everyone.** It works by keyboard, text stays readable on every colour, and touch targets are at least 44 px.

| Role | Can manage |
| --- | --- |
| Customer | Their own profile, bag, reviews, posts and comments |
| Staff | Products, reviews, journal, careers and community |
| Administrator | All of the above, plus people, store figures and settings |

The `role_permissions` table decides this. Change it there, and the app and the database both follow.

> **What is real and what is not.** WizTech is a fictional company, and its products, people and reviews are invented. Accounts, the bag, reviews, posts and the back office all work. Checkout shows every step, but does not save orders or take payments yet. That is [next on the roadmap](docs/ROADMAP.md).

## Set up

You need Node.js 22 or later and a free [Supabase](https://supabase.com) project.

1. Install dependencies from the project root: `npm install`
2. Copy `client/.env.example` to `client/.env` and fill it in. The values are under **Project Settings > API keys**.
3. In the Supabase dashboard, open **SQL Editor** and run each file in `supabase/migrations/` once, oldest first. Then run `supabase/seed.sql` for the sample store. The seed is safe to run again.
4. Under **Authentication > URL Configuration**, set the site URL to `http://localhost:5173` and add `http://localhost:5173/**` to the redirect URLs. Email confirmation and password reset links need both.
5. Start the app: `npm run dev`, then open http://localhost:5173

### Make yourself an admin

Register in the app, then run this in the SQL Editor with your email address:

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'you@example.com')
returning name, role;
```

It should print your name. If it prints nothing, the email does not match an account. Reload the app, open **You** and choose **Run the store**.

### Sign in as a sample person

The sample people have no password, so nobody can sign in as them. To use one in a demo, give it a password in the SQL Editor:

```sql
update auth.users
set encrypted_password = extensions.crypt('choose-a-password', extensions.gen_salt('bf'))
where email = 'priya@wiztech.example';
```

`priya`, `dev`, `aisha` and `kavya` are customers. `maya`, `rohan` and `sana` are staff.

### Google sign-in (optional)

Turn on Google under **Authentication > Sign In / Providers** in Supabase. Email and password sign-in works without it.

## Put it online

The store runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/). `wrangler.jsonc` tells Cloudflare what to publish.

1. In Cloudflare, open **Workers & Pages**, create an application and import this repository. Name it `wiztech`, or change `name` in `wrangler.jsonc` to match.
2. Use `npm run build` as the build command and `npx wrangler deploy` as the deploy command.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as **build** variables, with the values in `client/.env`. Then deploy. The home page's first products are saved into the page at this point, which is why it opens so quickly.
4. In Supabase, open **Authentication > URL Configuration**. Set the site URL to the new address, and add the same address with `/**` at the end to the redirect URLs. Sign-up and password reset emails need both.

Every push to `main` then updates the live store.

The build is plain files, so other static hosts work too. Publish `client/dist`, and send addresses that are not files to `index.html`.

## Rebrand it

In the back office, open **Settings** to change the store name, headline, logo, colour and currency. The whole store updates as soon as you save. Changing the currency does not convert prices.

The Indian parts (number and date style, time zone, GST rate, states, mobile numbers) are in `client/src/utils/india.js`. The time zone is also in the `store_figures` database function.

## Keep the free database awake

Supabase pauses free projects after about a week of low activity. `.github/workflows/keep-alive.yml` makes a small database call every four hours to prevent that. GitHub turns schedules off in public repositories after 60 days without activity. When it emails you about that, open the **Actions** tab and turn the workflow back on, or make the repository private.

This lowers the risk but cannot rule out a pause. Only a paid Supabase plan guarantees it. A paused project can be restored from the Supabase dashboard.

## Project layout

```
client/                 React app
supabase/migrations/    Database schema, one file per change
supabase/seed.sql       Sample products, people and what they wrote
.github/workflows/      Keep-alive schedule
docs/                   Roadmap, design system, original brief
```

The ideas behind the design are in [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md). Photos are from [Unsplash](https://unsplash.com). The typeface is [Mona Sans](https://github.com/github/mona-sans).
