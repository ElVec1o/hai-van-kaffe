"""Unit economics behind BUSINESS_PLAN.md. Change an assumption, run: python3 model/model.py"""
VND_PER_SEK = 2475
ROBUSTA_VND, ARABICA_VND = 234_000, 378_000   # roasted, per kg (one published price list)
FREIGHT = 60          # SEK per gross kg by air: ASSUMPTION, get quotes
GROSS = 1.2           # gross weight / net coffee
BATCH_COST, BATCH_KG = 4_500, 200             # customs agent + lab test per shipment
RETAIL_PACK, CAFE_PACK = 20, 10               # SEK per kg
BAG_PRICE, VAT = 139, 0.06                    # 250 g bag incl. VAT
CAFE_PRICE, CAFE_DELIVERY = 320, 10           # SEK per kg excl. VAT
PICK_PACK = 12
FIXED_MONTH = 9_000   # storage, web, insurance, accounting, marketing; no salary


def margins(freight=FREIGHT):
    coffee = (ROBUSTA_VND + ARABICA_VND) / 2 / VND_PER_SEK
    base = coffee + freight * GROSS + BATCH_COST / BATCH_KG
    bag_cost = (base + RETAIL_PACK) / 4
    bag = BAG_PRICE / (1 + VAT) - bag_cost - (BAG_PRICE * 0.025 + 2) - PICK_PACK
    cafe = CAFE_PRICE - (base + CAFE_PACK) - CAFE_DELIVERY
    return bag_cost, bag, base + CAFE_PACK, cafe


if __name__ == "__main__":
    bag_cost, bag, cafe_cost, cafe = margins()
    print(f"250 g bag: landed {bag_cost:.1f}, contribution {bag:.1f} SEK")
    print(f"Cafe kg:   landed {cafe_cost:.1f}, contribution {cafe:.1f} SEK")
    for name, bags, kg in (("Low", 1200, 240), ("Base", 3000, 900), ("High", 6000, 2400)):
        rev = bags * BAG_PRICE / (1 + VAT) + kg * CAFE_PRICE
        profit = bags * bag + kg * cafe - 12 * FIXED_MONTH
        print(f"{name:5} {bags/4+kg:5.0f} kg  revenue {rev:9,.0f}  result {profit:9,.0f} SEK")
    print("Break-even, bags only:", round(12 * FIXED_MONTH / bag), "per year")
    for f in (40, 60, 90, 120):
        _, b, _, c = margins(f)
        print(f"Freight {f:3}/kg: bag {b:5.1f}, cafe kg {c:5.1f}")
