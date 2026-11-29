// The facts the website and the sales helper answer from. Browser-safe: no server code here.
// Keep this in step with the sheet details shown on the page.

export const COMPANY = {
  name: "Sri Venkateswara Fiber Sheet Industries",
  owner: "Bhaskar R",
  phones: ["9246491992", "9247169743"],
  address:
    "# 3-1-291/18 C, Near Ramarajyanagar, Substation, Kabela, Vijayawada - 12",
  makes: "Fiber sheets, fiber products & raw materials",
} as const;

/** Every claim the assistant may repeat to a buyer. Anything outside this list is a "ask the owner". */
export const SHEET_FACTS = [
  "Material: Fiberglass Reinforced Plastic (FRP) — a fiber sheet, also sold as GRP sheet.",
  "Profiles available: corrugated, trapezoidal and plain (flat) sheets.",
  "Colours: translucent green, ocean blue, clear white and terracotta orange, plus custom colours on request.",
  "Lengths: sheets are cut to the size the buyer needs, so a run of any length is possible.",
  "Uses: roofing and skylights for homes, sheds, shops, godowns, factories, verandas and parking areas, plus partitions and daylight bands.",
  "Benefits: rust-free, lightweight, passes daylight, resists UV and weather, and is easy to cut and fix on site.",
  "Also made here: stainless steel wind-driven turbo air ventilators that push hot roof air out without electricity.",
  "Raw materials supplied: fiberglass mat and roving, resin and other FRP inputs for fabrication work.",
  "Prices and delivery dates are quoted per sheet by size, colour and quantity, and the owner confirms them on the phone.",
  "Buyers can visit the unit at Kabela, Vijayawada and inspect sheets before ordering.",
] as const;
