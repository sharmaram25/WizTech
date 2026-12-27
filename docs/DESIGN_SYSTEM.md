# Design system

**Every product sets the colour of the room.** The background of a product's photo becomes the background of its card and its page, so the shop changes colour as you move through it. Everything else stays black, white and quiet.

## Colour

| Name | Meaning |
| --- | --- |
| `room`, `ink` | The current background, and the black or white that reads best on it |
| `mute`, `line`, `wash` | Softer text, hairlines and filled areas, all mixed from `ink` |
| `accent`, `on-accent` | The store's own colour, set by the client in Settings |
| `danger` | Deleting things |

- `useRoom(tone)` paints the whole page. `roomStyle(tone)` paints one element, and everything inside it follows.
- `.sheet` is a white area and `.night` a black one, whatever the room is.
- Never write a fixed colour in a component. Use the names above, so it works in every room.
- A product's `tone` is read from its photo when staff save it. They can change it by hand.

## Type

Mona Sans, one variable font file, in `client/public/fonts`. `.display` is extra wide for page titles, `.title` is for headings, and `.stretch` widens on hover. Body text is never smaller than 14px.

## Shape and layout

- Cards and panels use `rounded-tile`. Buttons and chips are fully round.
- `.mosaic` makes every fifth card large.
- `.shell` holds the page margins.
- Touch targets are at least 44px.

## The dock

One bar at the bottom, the same on phones and desktops: Home, Shop, Search, Bag, You. Search, Bag and You open inside it. When a product's own button is out of sight, the dock offers that product.

Every button in it works at all times, whatever is open. An empty bag and an empty search offer products, so neither is a dead end. A tap outside, a swipe down, Escape and Android's Back button all close it. `/` or Ctrl+K opens search.

## Movement

- Changing page: the product photo travels from its card to the product page. See `utils/motion.js`.
- Adding to the bag: the photo flies into the dock.
- Filtering: cards that stay slide to their new places, and the filters stay at the top of the screen.
- Never block a tap to show an animation. The new page is there at once, and the movement happens on top of it.
- Fade the background of `body`, not the colour variables. Changing those on every frame makes the browser restyle the whole page.
- All of it is switched off for people who ask their device for less motion.

## Small things

| Situation | What to use |
| --- | --- |
| Adding to the bag | `useAdd` and `AddLabel`. The button says "Added", and a limit is explained |
| Something that can be undone | Do it, then offer Undo with `nudge` |
| Something that cannot | Ask first with `confirm`. Never the browser's own dialog |
| A guest needs an account | `nudge` or a link to `/login` with `state.from`, so they come back to the same place |
| A mistake in a form | Say so next to the form, and keep what was typed |
| Closing a dialog with text in it | `Dialog` asks first |
| Loading | Show the older copy while a newer one loads (`useLoad`). A placeholder has the size of the real thing |

## Speed

- The build saves the home page's first products inside the page (`vite.config.js`), then the app checks them for changes.
- Links fetch their page and its data when a pointer or finger reaches them. `utils/requests.js` lists what each page asks for.

## Where things are

| Folder in `client/src` | Holds |
| --- | --- |
| `components/ui` | Buttons, fields, cards, dialogs |
| `components/layout` | Top bar, dock and its panels, footer |
| `components/admin` | One file per admin area. `Manager` is the shared list and form |
| `services` | Every request to Supabase |
| `store` | Signed-in person, bag, likes, dock, store settings |
| `utils/india.js` | Rupees, GST, states, time zone |
