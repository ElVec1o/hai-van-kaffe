# Business plan: roasted coffee from Da Nang to Sweden

Working name: **Hải Vân Kaffe**, after the pass just north of Da Nang. Check trademark and domain before using it.
Written 27 December 2026. Amounts in SEK, at 2,475 VND per SEK.

## The plan in short

Import small batches of coffee roasted in Da Nang, fly them to Sweden, and sell them as 250 g bags online and 1 kg bags to cafés and restaurants.

- **Why it can work:** Swedes drink a lot of coffee (CBI puts it at 9.9 kg per person a year), roasted coffee from Vietnam enters the EU at 0% duty instead of 7.5%, and few Swedish shops sell good Vietnamese coffee.
- **What decides it:** air freight cost, and whether the roastery can trace every lot to the farm plot.
- **Money:** about 54 SEK contribution per 250 g bag. Break-even is about 2,000 bags a year with no café sales and no salary.
- **Start small:** roughly 95,000 SEK gets one 200 kg batch to market.

## Settle this first: the deforestation rule (EUDR)

Roasted coffee is covered. The main start date is **30 December 2026**. Small firms get until 30 June 2027, but secondary guides say only if they were established by 31 December 2024. **Assume a new company must comply from its first shipment.**

Before ordering, the roastery needs to supply, for every lot:

1. Coordinates of the farm plots the beans came from
2. Harvest dates and quantities
3. Evidence that the coffee was legally produced and the land not deforested after 2020

The importer files a due diligence statement in the EU system before customs clearance. Vietnam is classed as low risk, which simplifies the checks but does not remove the need for plot data.

**If the roastery can't provide this, don't ship. Find another roastery or lot.**

## Products

| Product | Coffee | For | Planned price |
|---|---|---|---|
| Phin | Robusta, dark roast | Phin filter, iced coffee with condensed milk | 139 per 250 g |
| Brygg | Arabica from Cầu Đất, medium roast | Swedish filter brewers | 139 per 250 g |
| Café bag | Either | Cafés and restaurants | 320 per kg excl. VAT |

Add phin filters later: they sell well as a kit and have no roast date.

## Customers and competition

1. **Vietnamese restaurants and cafés.** They already serve cà phê sữa đá. Start here: a few accounts give steady volume.
2. **Home brewers** who buy speciality coffee online.
3. **People who have travelled in Vietnam,** and gift buyers.

| Competitor | Price seen |
|---|---|
| Johan & Nyström, 250 g seasonal whole beans | 110–129 |
| TRAN Coffee Lab, Stockholm: Vietnamese robusta, also roasted in Vietnam | from 179 (bag size not checked) |

TRAN is the direct competitor. Buy its coffee and taste it against yours. The difference to aim for is a visible roast date, an arabica for filter brewers, and café supply.

## Cost of one 250 g bag

| Item | SEK |
|---|---|
| Roasted coffee (half robusta, half arabica) | 30.9 |
| Air freight, at 60 per gross kg | 18.0 |
| Customs agent and lab test, spread over 200 kg | 5.6 |
| Bag and label | 5.0 |
| Duty, with proof of origin | 0 |
| **Landed cost** | **59.5** |
| Price excl. 6% VAT | 131.1 |
| Card fees, picking and packing | 17.5 |
| **Left per bag** | **54.1** |

The customer pays delivery. A café kilo lands at about 228 and leaves about 82.

Coffee prices come from one undated Vietnamese price list, **not from your roastery**. Freight, packing, handling, café price and fixed costs are estimates. Replace them with real quotes in [`model/model.py`](model/model.py).

### Freight is the main risk

| Air freight per kg | Left per bag | Left per café kilo |
|---|---|---|
| 40 | 60 | 106 |
| **60 (assumed)** | **54** | **82** |
| 90 | 45 | 46 |
| 120 | 36 | 10 |

Above roughly 90 per kg, café sales stop being worth it. Sea freight is cheaper but takes weeks from the roast's freshness, so keep it for phin filters and packaging.

## First year

| | Low | Base | High |
|---|---|---|---|
| 250 g bags | 1,200 | 3,000 | 6,000 |
| Café kilos | 240 | 900 | 2,400 |
| Total coffee | 540 kg | 1,650 kg | 3,900 kg |
| Revenue excl. VAT | 234,000 | 681,000 | 1,555,000 |
| Result before salary and tax | −23,000 | 128,000 | 413,000 |

Fixed costs are set at 9,000 a month. These are scenarios, not forecasts. Even the base case is a side income, not a full salary.

### Money needed to start

| Item | SEK |
|---|---|
| First 200 kg batch, landed | 48,000 |
| Samples and test shipment | 7,000 |
| Registration, insurance, accounting set-up | 10,000 |
| Label design, photos, website | 10,000 |
| Reserve | 20,000 |
| **Total** | **95,000** |

Import VAT at 6% is also reported and normally recovered through the VAT return.

## Import checklist

**Company**
- [ ] Register the company, VAT and an EORI number (Skatteverket, Tullverket)
- [ ] Register the food business with the municipality; online sales count
- [ ] Check packaging producer responsibility with Naturvårdsverket

**Each shipment**
- [ ] EUDR plot data received and statement filed
- [ ] Proof of origin for 0% duty: the exporter can declare it on the invoice up to €6,000; above that, a certificate from the Vietnamese authorities
- [ ] Goods go to the EU without further processing on the way
- [ ] Commodity code confirmed: 0901 21 for roasted, not decaffeinated
- [ ] Lab report: ochratoxin A at or below 3.0 µg/kg. Ask the lab for acrylamide too
- [ ] Swedish label: name, net weight, best before, importer's name and address, lot number, origin
- [ ] No organic claims without EU organic certification

Food VAT is 6% until 31 December 2027, then due to return to 12%. At a 139 price that costs about 7 per bag.

## First 90 days

| When | Do | Go on only if |
|---|---|---|
| Weeks 1–2 | Get the roastery's export price, minimum order and EUDR plot data. Get three freight quotes | Plot data exists; freight is under 90 per kg |
| Weeks 3–5 | Fly in 5–10 kg of samples. Run the lab test. Taste with 10 cafés and restaurants | Lab passes; 3 cafés say they'd order |
| Weeks 4–7 | Register the company and food business. Finish labels | Registrations done |
| Weeks 8–10 | Order the first 200 kg | Deposit terms agreed in writing |
| Weeks 11–13 | Deliver to cafés first, then open online sales | Reorder when half the batch is sold |

## Agree with the roastery in writing

Price and currency, minimum order, roast date no more than 5 days before dispatch, who pays if a lab test or customs check fails, EUDR data for every lot, and Swedish exclusivity (ask for 12 months).

## Sources

- Duty: [KVK coffee import table](https://www.kvk.nl/en/international/importing-coffee-and-tea/), [Vietnam News Agency on 0% under EVFTA](https://en.vietnamplus.vn/vietnam-ships-first-batch-of-coffee-to-eu-under-evfta/183100.vnp)
- Proof of origin: [European Commission, EU–Vietnam agreement](https://trade.ec.europa.eu/access-to-markets/en/content/eu-vietnam-free-trade-agreement)
- EUDR: [Commission dates](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation_en), [country risk list](https://green-forum.ec.europa.eu/nature-and-biodiversity/deforestation-regulation-implementation/countries-and-partnerships/country-classification-list_en), [2024 cut-off, secondary source](https://plotdossier.com/en/guides/eudr-deadlines-2026-2027)
- Food VAT: [Riksdag decision](https://www.riksdagen.se/en/news/articles/2026/feb/25/temporarily-reduced-vat-on-food_cmsd274f5ec-c794-4c1f-8eaf-7811a27dfcb5en/)
- Ochratoxin A: [Eurofins](https://www.eurofins.com/en-de/food-testing/news/maximum-levels-for-ochratoxin-a-in-food/)
- Market: [CBI, Scandinavia](https://cbi.eu/market-information/coffee/scandinavia/market-potential)
- Shop prices: [Johan & Nyström at Nybryggt](https://nybryggt.nu/julkaffe/johan-nystrom-julkaffe-2026-kaffebonor-250g), [Delitea](https://www.delitea.se/bryggkaffe-hela-bonor), [Kaffe.se](https://www.kaffe.se/kaffe_produkt.php?products_id=301), [TRAN Coffee Lab](https://trancoffeelab.com/en)
- Food registration for online sales: [Malmö stad](https://malmo.se/For-foretag-och-verksamheter/Forsaljning-av-livsmedel/Starta-och-driva-livsmedelsverksamhet/Starta-livsmedelsverksamhet/E-handel-med-livsmedel.html)

EORI, packaging responsibility, the label list and the EUDR data list are from general knowledge, not checked against the authorities for this plan. Confirm them, and the company-age rule, before the first order.
