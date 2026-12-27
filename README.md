# Da Nang coffee to Sweden

- [HANDOFF.md](HANDOFF.md): start here to run, change or publish your own copy. [HANDOFF_PROMPT.md](HANDOFF_PROMPT.md) is a prompt to paste into Claude
- [BUSINESS_PLAN.md](BUSINESS_PLAN.md): the plan, costs, import checklist and first 90 days
- [docs/](docs/): the website, live at https://danang-coffee-sweden.netlify.app (copy at https://elvec1o.github.io/hai-van-kaffe/). Plain HTML, no build step
  - `index.html`: the project page: business plan, the four designs, and draft messages to the roastery, freight companies and cafés
  - `hai-van/`, `fika-da/`, `rang/`, `song-han/`: the designs, in Swedish and English
  - `plan/`: styles and scripts for the project page. Its money figures come from the calculator model
  - `shots/`: screenshots of the designs
  - `photos/`: CC0 photos, with [credits](docs/photos/CREDITS.md)
  - `calculator/`: bad, normal, best and custom case. The numbers are in `calculator/model.js`
  - `shared/`: order form, language switch, the design bar, and `names.js`: the nine names you can try on every design (`?name=phin-fika`, or keys 1 to 9)

## Run it locally

```bash
python3 -m http.server 4173 --directory docs
```

## After picking a design

1. Move that folder's files to `docs/`, delete the other designs, write the chosen name into the page, and remove `shared/switch.js` and `shared/names.js`.
2. Set `CONTACT_EMAIL` at the top of `docs/shared/order.js`. Until then the form only copies the request.
3. Confirm the name, range and prices with the roastery.
