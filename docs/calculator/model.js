// The one place the business numbers live. All amounts in SEK.
export const FIELDS = {
  bags:      { group: "Sales in a year", label: "250 g bags sold", min: 0, max: 12000, step: 50, unit: "bags" },
  cafeKg:    { group: "Sales in a year", label: "Coffee sold to cafés", min: 0, max: 6000, step: 20, unit: "kg" },
  bagPrice:  { group: "Prices", label: "250 g bag, incl. VAT", min: 80, max: 260, step: 1, unit: "kr" },
  cafePrice: { group: "Prices", label: "Café price per kg, excl. VAT", min: 150, max: 600, step: 5, unit: "kr" },
  vat:       { group: "Prices", label: "Food VAT", min: 0, max: 25, step: 1, unit: "%" },
  coffee:    { group: "Costs per kg", label: "Roasted coffee from the roastery", min: 50, max: 400, step: 1, unit: "kr" },
  freight:   { group: "Costs per kg", label: "Air freight door to door, per kg shipped", min: 10, max: 200, step: 1, unit: "kr" },
  lost:      { group: "Costs per kg", label: "Coffee unsold or damaged", min: 0, max: 30, step: 1, unit: "%" },
  batchKg:   { group: "Each shipment", label: "Shipment size", min: 20, max: 1000, step: 10, unit: "kg" },
  batchCost: { group: "Each shipment", label: "Customs agent and lab test", min: 0, max: 15000, step: 100, unit: "kr" },
  packing:   { group: "Each order", label: "Picking and packing, per bag", min: 0, max: 50, step: 1, unit: "kr" },
  fixed:     { group: "Every month", label: "Storage, web, insurance, marketing", min: 0, max: 60000, step: 500, unit: "kr" },
  pay:       { group: "Every month", label: "Your own pay, total cost", min: 0, max: 80000, step: 1000, unit: "kr" }
};

const normal = { bags: 3000, cafeKg: 900, bagPrice: 169, cafePrice: 320, vat: 6, coffee: 124, freight: 80, lost: 3, batchKg: 200, batchCost: 4500, packing: 12, fixed: 9000, pay: 0 };
export const SCENARIOS = {
  bad:    { ...normal, bags: 1200, cafeKg: 240, bagPrice: 139, cafePrice: 290, coffee: 150, freight: 105, lost: 10, batchKg: 100 },
  normal,
  best:   { ...normal, bags: 6000, cafeKg: 2400, bagPrice: 189, cafePrice: 340, coffee: 110, freight: 55, lost: 1, batchKg: 400 }
};

const GROSS = 1.2;                          // kg shipped per kg of coffee, with packaging
const BAG_PACK = 5, CAFE_PACK = 10;         // bag and label: per 250 g bag, per café kg
const CAFE_DELIVERY = 10;                   // per kg
const CARD_RATE = 0.025, CARD_FIXED = 2;    // per bag sold online

export function calculate(v) {
  const perKg = v.coffee + v.freight * GROSS + (v.batchKg > 0 ? v.batchCost / v.batchKg : 0);
  const lost = 1 / (1 - v.lost / 100);      // buy extra to cover what is never sold
  const exVat = v.bagPrice / (1 + v.vat / 100);
  const bag = {
    vat: v.bagPrice - exVat,
    coffee: v.coffee / 4,
    freight: v.freight * GROSS / 4,
    batch: (v.batchKg > 0 ? v.batchCost / v.batchKg : 0) / 4,
    pack: BAG_PACK,
    lost: (perKg / 4 + BAG_PACK) * (lost - 1),
    selling: v.bagPrice * CARD_RATE + CARD_FIXED + v.packing
  };
  const bagLeft = v.bagPrice - Object.values(bag).reduce((a, b) => a + b, 0);
  const cafeLeft = v.cafePrice - (perKg + CAFE_PACK) * lost - CAFE_DELIVERY;
  const yearly = 12 * (v.fixed + v.pay);
  const fromCafes = v.cafeKg * cafeLeft;
  const result = v.bags * bagLeft + fromCafes - yearly;
  return {
    bag, bagLeft, cafeLeft, result,
    revenue: v.bags * exVat + v.cafeKg * v.cafePrice,
    kg: (v.bags / 4 + v.cafeKg) * lost,
    breakEvenBags: bagLeft > 0 ? Math.max(0, Math.ceil((yearly - fromCafes) / bagLeft)) : null
  };
}
