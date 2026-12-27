# Handoff: Da Nang coffee to Sweden

For someone picking this project up in their own Claude. Written 27 December 2026. The files here are the finished sites: copy them, don't rebuild them from a description.

## What it is

A plan to import small batches of coffee, grown in the highlands around Da Nang and roasted in the city, and sell them in Sweden. The project has:

- a page with the business plan, four designs to compare, and four draft messages
- four complete shop designs in Swedish and English: Hải Vân, Fika Đá, Rang, Sông Hàn
- a name picker that puts any of nine names on any design
- a calculator with bad, normal, best and custom cases

| | |
|---|---|
| Live site | https://danang-coffee-sweden.netlify.app |
| Files | https://github.com/ElVec1o/hai-van-kaffe (public) |
| Zip of the files | https://github.com/ElVec1o/hai-van-kaffe/archive/refs/heads/main.zip |

You can read and copy all of this without an account. You can't change the live site or this repository unless the owner gives you access, so work in your own copy.

## Get an exact copy running

```bash
git clone https://github.com/ElVec1o/hai-van-kaffe.git
cd hai-van-kaffe
python3 serve.py
```

Open http://localhost:4173. Plain HTML, CSS and JavaScript: nothing to install or build, and fonts and photos are included. Use the server rather than opening the files directly, because the plan and calculator pages don't work from `file://`. `serve.py` needs only Python 3. Plain `python3 -m http.server` can drop files on these pages, which shows up as missing images or buttons; reload if you see that.

The live site also has a small "Powered by Netlify" badge and a comment in the HTML. The host adds those; everything else is identical.

If the zip came with a `SHA256SUMS` file, `shasum -a 256 -c SHA256SUMS` (Mac) or `sha256sum -c SHA256SUMS` (Linux) confirms every file is identical to the original.

## Put your own copy online

Any static host works. The folder to publish is `docs`.

- **GitHub Pages:** fork the repository, then Settings → Pages → Deploy from a branch → `main`, `/docs`.
- **Netlify:** drag the `docs` folder onto https://app.netlify.com/drop.

Then replace `https://danang-coffee-sweden.netlify.app` in the four designs' `og:image` tags with your own address, so shared links show your previews.

## Where to change things

| To change | Edit |
|---|---|
| Names in the picker, and their explanations | `LIST` in `docs/shared/names.js` (id, Swedish, English) |
| One design's text, colours, layout | `docs/<design>/index.html` and `style.css` |
| The bags | `docs/shared/bag.js` (`BRANDS` holds each design's colours and photos) |
| The tabbed story, on all designs | `docs/shared/story.js` |
| Order form, contact email, bag price in the form | `docs/shared/order.js` (`CONTACT_EMAIL`, `BAG_PRICE`) |
| Costs, prices and cases | `docs/calculator/model.js`; the plan page reads its results from here |
| Plan text | `docs/index.html`, and the longer `BUSINESS_PLAN.md` |
| Draft messages | `docs/plan/messages.js` |
| Interactive parts | `fika-da/glass.js` (milk slider), `rang/roast.js` (roast slider), `song-han/clock.js` (clocks) |

How it works:

- Every visible text exists twice, as `<span lang="sv">` and `<span lang="en">`. Always change both.
- `data-name`, `data-about` and `data-why` mark the text the name picker replaces. `data-own` on `<body>` is the design's original name.
- The name can be set by link: `/rang/?name=phin-fika`. Keys 1 to 9 pick a name, 0 restores the original.
- The bag price, 169 kr, is also written in the page texts. If it changes, search all of `docs/` and `BUSINESS_PLAN.md`.
- The plan page's still previews are images in `docs/shots/`. Retake them after changing a design's first screen.
- Movement is switched off for visitors who ask for reduced motion. Keep that.

## Decided

- The coffee is **grown in the highlands around Da Nang** and **roasted in Da Nang**. Keep the two apart in all texts.
- Two coffees: Brygg (medium-roasted arabica) and Phin (dark-roasted robusta). 250 g bags at 169 kr, 1 kg for cafés.
- The bag has a one-way valve, so the coffee can be sealed and shipped straight after roasting.
- The nine names: Phin Fika, Bergsrost, Cloud Pass, Second Crack, Mist Line, Cloud Roast, Dimrost, Phinrost, Phinemang.

## Still open

- Which name and which design. No name has been checked for trademarks, domains or existing brands.
- With Phin Fika, Phinrost or Phinemang, the dark coffee called Phin probably needs another name.
- `CONTACT_EMAIL` is empty, so the order form only copies the request.
- Freight costs are estimates from published prices, not quotes. Range, prices and origin are not confirmed by a roastery.
- The EU deforestation rule needs farm plot coordinates for every lot. This decides whether the import can happen at all.
- The draft messages have not been sent. A Vietnamese speaker should read the Vietnamese one.
- The photos are stock (all CC0, see `docs/photos/CREDITS.md`). Replace the farm, bean and roasting pictures with real ones.

Don't invent farms, villages, customer quotes or certifications to fill the gaps.

## Send changes back

Fork, commit to a branch, and open a pull request to the original repository. The owner decides what goes on the live site.
