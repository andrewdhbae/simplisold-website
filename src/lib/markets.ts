export type MarketKind = "city" | "county";

export type Market = {
  slug: string;
  name: string;
  kind: MarketKind;
  county: string;
  region: string;
  headline: string;
  subhead: string;
  intro: string;
  localNotes: string[];
  places: string[];
  metaTitle: string;
  metaDescription: string;
};

export const markets: Market[] = [
  {
    slug: "bakersfield",
    name: "Bakersfield",
    kind: "city",
    county: "Kern County",
    region: "Kern County",
    headline: "Sell Your Bakersfield House Fast for Cash",
    subhead:
      "Get a fair cash offer on your Bakersfield home in 24 hours. We buy as-is, with no repairs, no commissions, and a closing date you choose.",
    intro:
      "Bakersfield homes range from older central neighborhoods to newer tracts on the southwest and northwest sides. Heat, deferred maintenance, rental wear, and estate sales are common reasons owners here want a simpler path than listing. SimpliSold buys Bakersfield houses in any condition and closes through a licensed title and escrow company.",
    localNotes: [
      "City of Bakersfield code enforcement and Kern County rules can both come up, depending on whether the property sits inside city limits or in an unincorporated pocket.",
      "Rental properties near downtown, Oildale, and the east side often sell with tenants still in place. We ask about the lease early so the offer reflects the real situation.",
      "Older homes can carry roof, HVAC, or plumbing work that a financed buyer will flag. A cash sale lets you skip that repair list.",
    ],
    places: [
      "Downtown",
      "Oildale",
      "Rosedale",
      "Southwest Bakersfield",
      "Seven Oaks",
      "East Bakersfield",
      "Oleander",
      "Stockdale",
    ],
    metaTitle: "Sell My House Fast Bakersfield | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Bakersfield house fast for cash. SimpliSold buys Kern County homes as-is. Fair cash offer in 24 hours, no repairs, close in as little as 14 days.",
  },
  {
    slug: "palmdale",
    name: "Palmdale",
    kind: "city",
    county: "Los Angeles County",
    region: "Antelope Valley",
    headline: "Sell Your Palmdale House Fast for Cash",
    subhead:
      "Need to sell a Palmdale home without repairs or showings? Get a no-obligation cash offer in 24 hours and close on your timeline.",
    intro:
      "Palmdale sellers often deal with long commutes, tenant turnover, inherited homes, or a house that needs more work than a listing can absorb. We buy Palmdale properties as-is, including vacant homes and rentals, and we work around Antelope Valley title and HOA paperwork so escrow does not stall.",
    localNotes: [
      "Many Palmdale neighborhoods have HOAs. Dues, architectural rules, and estoppel letters show up in escrow, so we request them as soon as a sale is accepted.",
      "Desert climate is hard on roofs, stucco, and cooling systems. You do not need to repair those items before we make an offer.",
      "If you are relocating for work or family, you pick the closing date — in as little as 14 days when title is clear, or later if you need time to move.",
    ],
    places: [
      "Anaverde",
      "Rancho Vista",
      "Desert Rose",
      "East Palmdale",
      "West Palmdale",
      "Quartz Hill nearby",
    ],
    metaTitle: "Sell My House Fast Palmdale | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Palmdale house fast for cash. SimpliSold buys Antelope Valley homes as-is. Fair cash offer in 24 hours, no fees, close on your timeline.",
  },
  {
    slug: "lancaster",
    name: "Lancaster",
    kind: "city",
    county: "Los Angeles County",
    region: "Antelope Valley",
    headline: "Sell Your Lancaster House Fast for Cash",
    subhead:
      "SimpliSold buys Lancaster houses in any condition. Fair cash offer in 24 hours. No commissions, no repairs, close in as little as 14 days.",
    intro:
      "Lancaster has a mix of established neighborhoods, newer subdivisions, and rental stock that can be hard to sell the traditional way. If the house is vacant, inherited, tenant-occupied, or behind on maintenance, a cash sale can be the cleaner exit. We review each Lancaster property on its own condition and timeline.",
    localNotes: [
      "Lancaster and unincorporated Los Angeles County pockets follow different permit desks. We confirm which applies before we finalize an offer.",
      "Vacant homes in the Antelope Valley can sit with utilities off and deferred yard or roof work. We buy as-is, so you do not need to restore the property first.",
      "Probate and inherited homes are common. We can work with the executor or heirs and close through licensed escrow once authority to sell is in place.",
    ],
    places: [
      "Lancaster city center",
      "Quartz Hill",
      "West Lancaster",
      "East Lancaster",
      "Avenue J corridor",
      "Avenue K corridor",
    ],
    metaTitle: "Sell My House Fast Lancaster | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Lancaster house fast for cash. SimpliSold buys Antelope Valley homes as-is. Fair cash offer in 24 hours and a closing date you choose.",
  },
  {
    slug: "fresno",
    name: "Fresno",
    kind: "city",
    county: "Fresno County",
    region: "Central Valley",
    headline: "Sell Your Fresno House Fast for Cash",
    subhead:
      "Get a fair cash offer on your Fresno home in 24 hours. We buy as-is across Fresno — no repairs, no agent commissions, no obligation.",
    intro:
      "Fresno’s housing stock includes older bungalows, mid-century neighborhoods, and newer north Fresno tracts. Owners call us when a listing would mean repairs, tenant issues, probate, or months of holding costs. We buy Fresno houses in any condition and keep the process simple from offer to escrow.",
    localNotes: [
      "City of Fresno permits and Fresno County rules differ for unincorporated areas such as parts of the Fig Garden and rural edges. We check which office applies.",
      "Older Fresno homes often need foundation, plumbing, or electrical updates that financed buyers require. A cash sale lets you skip that work.",
      "If the property is a rental, we can buy with tenants in place and review the lease before we write the offer.",
    ],
    places: [
      "Tower District",
      "Fig Garden",
      "North Fresno",
      "Sunnyside",
      "West Fresno",
      "Old Fig Garden",
      "Woodward Park area",
    ],
    metaTitle: "Sell My House Fast Fresno | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Fresno house fast for cash. SimpliSold buys Central Valley homes as-is. Fair cash offer in 24 hours, no repairs, close in as little as 14 days.",
  },
  {
    slug: "kern-county",
    name: "Kern County",
    kind: "county",
    county: "Kern County",
    region: "Southern San Joaquin Valley",
    headline: "Sell Your Kern County House Fast for Cash",
    subhead:
      "We buy houses across Kern County — Bakersfield, Delano, Ridgecrest, Tehachapi, and nearby communities. Cash offer in 24 hours.",
    intro:
      "Kern County covers a wide map: Bakersfield neighborhoods, valley farm towns, mountain communities, and high-desert cities. Each area has different buyers, permit desks, and property conditions. SimpliSold buys Kern County houses as-is and prices each home on its own location and condition.",
    localNotes: [
      "Unincorporated Kern County properties go through county planning and code offices, while Bakersfield, Delano, and other cities run their own departments.",
      "Rural and larger-lot homes can have wells, septic, or outbuildings. Share those details up front so the offer is based on the actual property.",
      "We buy in Bakersfield and across the county, including homes that need repairs, have tenants, or are part of an estate.",
    ],
    places: [
      "Bakersfield",
      "Delano",
      "Ridgecrest",
      "Tehachapi",
      "Wasco",
      "Shafter",
      "Arvin",
      "Mojave",
      "Taft",
      "Oildale",
    ],
    metaTitle: "Sell My House Fast Kern County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Kern County house fast for cash. SimpliSold buys homes in Bakersfield and across Kern County as-is. Fair cash offer in 24 hours.",
  },
  {
    slug: "san-bernardino-county",
    name: "San Bernardino County",
    kind: "county",
    county: "San Bernardino County",
    region: "Inland Empire & High Desert",
    headline: "Sell Your San Bernardino County House Fast for Cash",
    subhead:
      "Cash offers for houses across San Bernardino County, from the Inland Empire to the High Desert. As-is purchase, close on your timeline.",
    intro:
      "San Bernardino County is one of the largest counties in the country, with very different markets in San Bernardino, Fontana, Ontario, Victorville, Hesperia, and mountain communities. SimpliSold buys houses across the county in any condition and keeps the sale on a clear cash timeline.",
    localNotes: [
      "City and county permit rules change from the valley floor to the High Desert. We confirm the local office before we price the property.",
      "High Desert homes can sit vacant or need cooling, roof, or stucco work. You do not need to repair the house before requesting an offer.",
      "Tenant-occupied rentals are common in the Inland Empire. We can buy with tenants in place when the numbers work.",
    ],
    places: [
      "San Bernardino",
      "Fontana",
      "Ontario",
      "Rancho Cucamonga",
      "Rialto",
      "Victorville",
      "Hesperia",
      "Apple Valley",
      "Redlands",
      "Colton",
    ],
    metaTitle:
      "Sell My House Fast San Bernardino County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your San Bernardino County house fast for cash. SimpliSold buys Inland Empire and High Desert homes as-is. Fair cash offer in 24 hours.",
  },
  {
    slug: "fresno-county",
    name: "Fresno County",
    kind: "county",
    county: "Fresno County",
    region: "Central Valley",
    headline: "Sell Your Fresno County House Fast for Cash",
    subhead:
      "We buy houses in Fresno, Clovis, Sanger, Reedley, and across Fresno County. Fair cash offer in 24 hours, as-is.",
    intro:
      "Fresno County includes the city of Fresno, Clovis, and a ring of valley towns with older housing and agricultural properties. Owners often need a faster sale because of probate, repairs, or a rental that is no longer worth managing. We buy Fresno County houses as-is and close through licensed escrow.",
    localNotes: [
      "Clovis and Fresno run their own building departments. Unincorporated county properties follow Fresno County rules.",
      "Homes with wells, septic systems, or extra lots need those details in the first conversation so the offer is accurate.",
      "Inherited and vacant homes can be sold without a cleanout. Leave unwanted belongings if you need to.",
    ],
    places: [
      "Fresno",
      "Clovis",
      "Sanger",
      "Reedley",
      "Selma",
      "Kerman",
      "Coalinga",
      "Fowler",
      "Parlier",
    ],
    metaTitle: "Sell My House Fast Fresno County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Fresno County house fast for cash. SimpliSold buys homes in Fresno, Clovis, and across the county as-is. Fair cash offer in 24 hours.",
  },
  {
    slug: "tulare-county",
    name: "Tulare County",
    kind: "county",
    county: "Tulare County",
    region: "Central Valley",
    headline: "Sell Your Tulare County House Fast for Cash",
    subhead:
      "Cash home buyers for Visalia, Tulare, Porterville, and communities across Tulare County. No repairs, no commissions.",
    intro:
      "Tulare County sellers often own older homes, rentals, or inherited properties in Visalia, Tulare, Porterville, and smaller valley towns. Listing can mean repairs, showings, and a financed buyer who may walk. SimpliSold buys Tulare County houses as-is and gives you a written cash offer to review.",
    localNotes: [
      "Each city handles its own code cases. County rules apply in unincorporated areas between the towns.",
      "Agricultural edges and larger lots can include wells, septic, or outbuildings. Tell us what is on the property.",
      "If you are managing a vacant house from out of town, we can work toward a close date that fits your schedule when title is clear.",
    ],
    places: [
      "Visalia",
      "Tulare",
      "Porterville",
      "Dinuba",
      "Exeter",
      "Lindsay",
      "Farmersville",
      "Woodlake",
    ],
    metaTitle: "Sell My House Fast Tulare County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Tulare County house fast for cash. SimpliSold buys homes in Visalia, Tulare, Porterville, and across the county as-is.",
  },
  {
    slug: "san-joaquin-county",
    name: "San Joaquin County",
    kind: "county",
    county: "San Joaquin County",
    region: "Northern Central Valley",
    headline: "Sell Your San Joaquin County House Fast for Cash",
    subhead:
      "We buy houses in Stockton, Lodi, Tracy, Manteca, and across San Joaquin County. Fair cash offer in 24 hours.",
    intro:
      "San Joaquin County stretches from Stockton and Lodi to Tracy and Manteca, with commute-driven demand and a large stock of older homes and rentals. If the property needs work, has tenants, or is tied up in an estate, a cash sale can be simpler than listing. We buy as-is and let you choose the closing date.",
    localNotes: [
      "Stockton, Tracy, Lodi, and Manteca each run local building and code offices. Unincorporated pockets follow county rules.",
      "Older Stockton housing can have deferred maintenance that financed buyers will not take on. You can sell that house as-is.",
      "Tracy and Manteca owners who are relocating can pick a close date that matches a job start or a move.",
    ],
    places: [
      "Stockton",
      "Lodi",
      "Tracy",
      "Manteca",
      "Lathrop",
      "Ripon",
      "Escalon",
      "Lockeford",
    ],
    metaTitle:
      "Sell My House Fast San Joaquin County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your San Joaquin County house fast for cash. SimpliSold buys homes in Stockton, Lodi, Tracy, Manteca, and across the county as-is.",
  },
  {
    slug: "sacramento-county",
    name: "Sacramento County",
    kind: "county",
    county: "Sacramento County",
    region: "Sacramento Region",
    headline: "Sell Your Sacramento County House Fast for Cash",
    subhead:
      "Cash offers for houses in Sacramento, Elk Grove, Citrus Heights, Rancho Cordova, and across Sacramento County.",
    intro:
      "Sacramento County includes established city neighborhoods, postwar suburbs, and newer Elk Grove and south-county tracts. Owners reach out when a house needs repairs, a rental has become a burden, or an inherited property needs a clean sale. SimpliSold buys Sacramento County homes as-is with a written offer in 24 hours.",
    localNotes: [
      "The City of Sacramento and surrounding cities each handle permits and code enforcement. County rules apply in unincorporated areas such as parts of Arden-Arcade and Fair Oaks.",
      "Older Sacramento homes can have foundation, sewer, or electrical issues. You do not need to fix those before we make an offer.",
      "HOA communities in Elk Grove and other suburbs need estoppel paperwork in escrow. We start that request when you accept an offer.",
    ],
    places: [
      "Sacramento",
      "Elk Grove",
      "Citrus Heights",
      "Rancho Cordova",
      "Folsom",
      "Galt",
      "Isleton",
      "Fair Oaks",
    ],
    metaTitle:
      "Sell My House Fast Sacramento County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Sacramento County house fast for cash. SimpliSold buys homes in Sacramento, Elk Grove, and across the county as-is. Fair cash offer in 24 hours.",
  },
  {
    slug: "riverside-county",
    name: "Riverside County",
    kind: "county",
    county: "Riverside County",
    region: "Inland Empire & Desert",
    headline: "Sell Your Riverside County House Fast for Cash",
    subhead:
      "We buy houses in Riverside, Moreno Valley, Corona, Temecula, Indio, and across Riverside County. As-is cash offers.",
    intro:
      "Riverside County covers Inland Empire cities and desert communities with very different housing and HOA rules. Sellers often want out of a rental, a vacant house, or a property that needs more work than they can fund. SimpliSold buys Riverside County houses in any condition and closes through licensed title and escrow.",
    localNotes: [
      "HOAs are common in Temecula, Murrieta, and many newer tracts. We request association documents as soon as escrow opens.",
      "Desert homes in the Coachella Valley can sit vacant seasonally. We can buy those properties as-is.",
      "If a tenant is in place, share the lease and payment status so the offer reflects occupancy.",
    ],
    places: [
      "Riverside",
      "Moreno Valley",
      "Corona",
      "Temecula",
      "Murrieta",
      "Hemet",
      "Menifee",
      "Indio",
      "Palm Desert",
      "Perris",
    ],
    metaTitle: "Sell My House Fast Riverside County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Riverside County house fast for cash. SimpliSold buys Inland Empire and desert homes as-is. Fair cash offer in 24 hours.",
  },
  {
    slug: "los-angeles-county",
    name: "Los Angeles County",
    kind: "county",
    county: "Los Angeles County",
    region: "Los Angeles County",
    headline: "Sell Your Los Angeles County House Fast for Cash",
    subhead:
      "Cash home buyers for Los Angeles County, including Palmdale, Lancaster, and communities across the county. Offer in 24 hours.",
    intro:
      "Los Angeles County is a large, varied market. Our focus includes the Antelope Valley cities of Palmdale and Lancaster, and we also review houses elsewhere in the county. If you need to sell as-is — because of repairs, tenants, probate, or a move — we can make a written cash offer and close on your timeline.",
    localNotes: [
      "Los Angeles County cities and unincorporated areas use different permit and code offices. We confirm the jurisdiction before we finalize an offer.",
      "Antelope Valley homes often face desert wear, HOA rules, and long-distance ownership. You can sell without repairing or flying in for showings.",
      "Probate sales in Los Angeles County depend on the authority granted to the personal representative. We can work alongside the estate attorney on timing.",
    ],
    places: [
      "Palmdale",
      "Lancaster",
      "Santa Clarita",
      "Long Beach",
      "Pasadena",
      "Pomona",
      "Torrance",
      "Glendale",
      "Los Angeles",
      "Quartz Hill",
    ],
    metaTitle:
      "Sell My House Fast Los Angeles County | Cash Offer in 24 Hours",
    metaDescription:
      "Sell your Los Angeles County house fast for cash. SimpliSold buys homes in Palmdale, Lancaster, and across the county as-is. Fair cash offer in 24 hours.",
  },
];

export const focusCities = markets.filter((market) => market.kind === "city");
export const targetCounties = markets.filter(
  (market) => market.kind === "county",
);

export function getMarketBySlug(slug: string): Market | undefined {
  return markets.find((market) => market.slug === slug);
}

export function getAllMarketSlugs(): string[] {
  return markets.map((market) => market.slug);
}
