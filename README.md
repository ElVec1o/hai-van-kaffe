# Hải Vân Kaffe

Roasted coffee from Da Nang to Sweden. The name is a working name.

- [BUSINESS_PLAN.md](BUSINESS_PLAN.md): the plan, costs, import checklist and first 90 days
- [model/model.py](model/model.py): the numbers behind it. Edit and run `python3 model/model.py`
- [docs/](docs/): the website, in Swedish and English. Plain HTML, no build step

## Run the website

```bash
python3 -m http.server 4173 --directory docs
```

## Before launch

1. Set `CONTACT_EMAIL` at the top of `docs/app.js`. Until then the form only copies the request.
2. Confirm the name, range and prices with the roastery.
3. To host on GitHub Pages: Settings → Pages → deploy from branch `main`, folder `/docs`. On a free account the repository must be public, which also makes the business plan public.
