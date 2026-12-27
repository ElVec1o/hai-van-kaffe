# Da Nang coffee to Sweden

- [BUSINESS_PLAN.md](BUSINESS_PLAN.md): the plan, costs, import checklist and first 90 days
- [docs/](docs/): the website, live at https://elvec1o.github.io/hai-van-kaffe/. Plain HTML, no build step
  - `index.html`: compare the four designs
  - `hai-van/`, `fika-da/`, `rang/`, `song-han/`: the designs, in Swedish and English
  - `plan/`: the business plan as a website. Its money figures come from the calculator model
  - `photos/`: CC0 photos, with [credits](docs/photos/CREDITS.md)
  - `calculator/`: bad, normal, best and custom case. The numbers are in `calculator/model.js`
  - `shared/`: order form, language switch and the design bar

## Run it locally

```bash
python3 -m http.server 4173 --directory docs
```

## After picking a design

1. Move that folder's files to `docs/`, delete the other designs, and remove `shared/switch.js`.
2. Set `CONTACT_EMAIL` at the top of `docs/shared/order.js`. Until then the form only copies the request.
3. Confirm the name, range and prices with the roastery.
