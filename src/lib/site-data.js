const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

const FILES = "https://db.app/api/apps/6b0675e427310d5675b3b8c7/files/mp/public/6b0675e427310d5675b3b8c7/";

// Real photographs of the students' scale model, taken from the SEED business plan.
export const IMAGES = {
  letters: FILES + "eb7baada8f68027ed5641e02be185106_letters.jpg",
  model: FILES + "74f6702f9c72459c6e42d1a0a0e7bd36_model.jpg",
  coconut: FILES + "b4a4e4187a8e58f6fe06ac01bd971b43_coconut.jpg",
  entry: FILES + "c68aa5f6dd0b67ded39aaf125260785b_entry.jpg",
};

export const SERVICES = [
  "Greenhouse Ferris wheel",
  "Pollinator Paradise",
  "EcoBreeze cooling",
  "Seed Library",
  "Shifting sports floors",
  "Equestrian stables",
  "Beach and water sports",
  "Farm-to-table dining",
  "Wave power",
  "Pulley car park",
];

export const STATS = [
  { value: "20", unit: "", label: "Attractions across the resort" },
  { value: "15", unit: "students", label: "Designed and built the model" },
  { value: "06", unit: "", label: "Ways the resort earns its keep" },
  { value: "30", unit: "%", label: "Less grid electricity, our target" },
];

export const HIGHLIGHTS = [
  {
    title: "Greenhouse Ferris wheel",
    text: "Ten glass cabins of real plants, from roses to succulents, with views across the resort.",
  },
  {
    title: "Pollinator Paradise",
    text: "A walk-through garden that shows how bees and butterflies keep nature alive.",
  },
  {
    title: "EcoBreeze cooling",
    text: "A new cooling system made for SEED that uses a fraction of an air conditioner's electricity.",
  },
  {
    title: "Shifting sports floors",
    text: "Smart floors switch between football, tennis and basketball at a touch.",
  },
];

export const ROOMS = [
  {
    slug: "coconut-houses",
    index: "01",
    name: "Coconut houses",
    tagline: "Cosy homes made from recycled palm wood.",
    description:
      "A relaxed, tropical stay in the middle of the greenery. The Coconut House in the students' model sits among flowers, shells and winding garden paths.",
    image: IMAGES.coconut,
    tags: ["Recycled palm wood", "In the gardens", "Tropical"],
    bestFor: "Couples and small families",
    tint: "bg-leaf-pale",
  },
  {
    slug: "treehouses",
    index: "02",
    name: "Treehouses",
    tagline: "Built high up in the branches.",
    description:
      "A stay among the trees, above the forest trails and a short walk from the central hub.",
    image: null,
    tags: ["Among the trees", "Forest trails", "Quiet"],
    bestFor: "Nature lovers",
    tint: "bg-sun-pale",
  },
  {
    slug: "eco-buildings",
    index: "03",
    name: "Eco-buildings",
    tagline: "Solar-powered and built from local stone.",
    description:
      "Larger buildings with balconies over the gardens, designed for school trips and big groups.",
    image: IMAGES.model,
    tags: ["Solar-powered", "Local stone", "Groups"],
    bestFor: "School trips and large groups",
    tint: "bg-sky-pale",
  },
  {
    slug: "private-villas",
    index: "04",
    name: "Eco villas",
    tagline: "Private villas that save electricity and water.",
    description:
      "Whole villas for business guests and families. In the Business Pack they come with a personal assistant and access to the meeting room.",
    image: null,
    tags: ["Whole villa", "Meeting room access", "Saves energy"],
    bestFor: "Business guests and families",
    tint: "bg-coral-pale",
  },
];

export const PACKAGES = [
  {
    label: "1 guest",
    name: "Explorer Pack",
    text: "Stay, three farm-fresh meals a day, plus Ferris wheel and Pollinator Paradise entry.",
    price: "AED 1,299",
    note: "7 nights: AED 7,794",
  },
  {
    label: "2 adults + 2 children",
    name: "Family Pack",
    text: "Everything in the Explorer Pack for four, plus a kids' play area, beach access and one family workshop.",
    price: "AED 2,999",
    note: "Extra adult AED 499 · extra child AED 249 · up to 7 guests · 7 nights: AED 17,994",
  },
  {
    label: "Up to 4 guests",
    name: "Business Pack",
    text: "A private eco villa, a personal assistant and meeting room access.",
    price: "AED 3,499",
    note: "Whole villa, meals included · 7 nights: AED 20,994",
  },
];

export const DAY_VISITS = [
  { option: "Day pass", detail: "Ferris wheel, Pollinator Paradise, gardens and beach; under 4s free", price: "AED 199 adult · AED 99 child" },
  { option: "School trip", detail: "Guided tour and one workshop; teachers go free", price: "AED 120 per student" },
  { option: "Workshops", detail: "Pottery, jam-making, seed planting or vermicomposting", price: "AED 75 each" },
  { option: "Go-karting", detail: "10-minute session", price: "AED 90" },
  { option: "Horse trail ride", detail: "Guided ride through nature", price: "AED 150" },
  { option: "Water sports", detail: "Kayaking, paddleboarding or jet skiing", price: "From AED 100" },
];

// Facts taken from the students' business plan, for the attractions page.
export const PLAN_FACTS = [
  { value: "AED 300m", label: "estimated building cost" },
  { value: "4 years", label: "from planning to opening day" },
  { value: "6", label: "revenue streams, from stays to tickets" },
  { value: "4", label: "guest groups: families, schools, tourists, companies" },
];

export const FACILITIES = [
  {
    code: "01", name: "Smart entrance",
    blurb: "Greenery, smart sensors and automatic gates for a safe, easy welcome.",
    detail: "The first thing guests meet is planting, not a barrier. Sensors run the automatic gates so arrival is quick and safe.",
    goodFor: "Every guest, on arrival",
    facts: [{ label: "Gates", value: "Automatic" }, { label: "Run by", value: "Smart sensors" }],
    image: IMAGES.entry, tags: ["Sensors", "Greenery"], tint: "bg-leaf-pale",
  },
  {
    code: "02", name: "Seed-shaped central hub",
    blurb: "A grand welcome building linking every part of the resort by easy walking paths.",
    detail: "Every visit starts here. The hub is the giant seed-shaped building at the middle of the plan, and the walking paths to the gardens, rides, restaurants and rooms all begin from it.",
    goodFor: "Every guest, on arrival",
    facts: [{ label: "Role", value: "Welcome building" }, { label: "Paths", value: "To every area" }],
    image: IMAGES.model, tags: ["Welcome building", "Walking paths"], tint: "bg-sun-pale",
  },
  {
    code: "03", name: "SEED Main Office",
    blurb: "The control centre that runs every smart system and resource.",
    detail: "Smart meters track energy and water in every area, and the office keeps the irrigation, gates, farm and car park running as they should.",
    goodFor: "Behind the scenes",
    facts: [{ label: "Tracks", value: "Energy and water" }, { label: "Runs", value: "Every smart system" }],
    tags: ["Control centre"], tint: "bg-leaf-pale",
  },
  {
    code: "04", name: "Greenhouse Ferris wheel",
    blurb: "Ten glass cabins of real plants, with views over the resort.",
    detail: "Each cabin is its own small greenhouse, so the ride goes up through real planting rather than empty glass. Entry is included in the Explorer and Family packs and in the day pass.",
    goodFor: "Everyone, and the best view on site",
    facts: [{ label: "Cabins", value: "10 glass" }, { label: "Planting", value: "Real plants" }, { label: "Included", value: "Packs and day pass" }],
    tags: ["10 cabins", "Real plants"], tint: "bg-sun-pale",
  },
  {
    code: "05", name: "Pollinator Paradise",
    blurb: "A garden for bees and butterflies that protects biodiversity.",
    detail: "Guests walk among flowers, butterflies, bees and birds, learn the difference between self-pollination and cross-pollination, and try hand-pollinating a bloom. Entry is included in the packs and the day pass.",
    goodFor: "Families, students and gardeners",
    facts: [{ label: "Format", value: "Walk-through garden" }, { label: "You try", value: "Hand-pollinating" }, { label: "Included", value: "Packs and day pass" }],
    tags: ["Garden", "Learning"], tint: "bg-leaf-pale",
  },
  {
    code: "06", name: "Sports complex",
    blurb: "Smart floors switch between football, tennis and basketball.",
    detail: "One court does the work of three. The surface changes markings and equipment, so the same ground hosts football in the morning and tennis in the afternoon, and saves land.",
    goodFor: "Guests who want a game",
    facts: [{ label: "Sports", value: "Football, tennis, basketball" }, { label: "Also", value: "Court bookings, events" }],
    tags: ["Football", "Tennis", "Basketball"], tint: "bg-sun-pale",
  },
  {
    code: "07", name: "Electric go-karts",
    blurb: "Fast fun with less air and noise pollution.",
    detail: "Electric karts keep the track quiet and the air clean. A session lasts ten minutes.",
    goodFor: "Older children and adults",
    facts: [{ label: "Session", value: "10 minutes" }, { label: "Price", value: "AED 90" }],
    tags: ["Electric"], tint: "bg-leaf-pale",
  },
  {
    code: "08", name: "Equestrian stables",
    blurb: "Gentle horses and peaceful trail rides through nature.",
    detail: "Horses are kept on site and the guided trail rides follow the quieter paths through the planted grounds.",
    goodFor: "Nature lovers and beginners",
    facts: [{ label: "Ride", value: "Guided trail" }, { label: "Price", value: "AED 150" }],
    tags: ["Trail rides"], tint: "bg-sun-pale",
  },
  {
    code: "09", name: "Water sports and beach",
    blurb: "Jet skiing, kayaking, paddleboarding and beach volleyball.",
    detail: "The water side of the resort: jet skis for the fast half hour, kayaks and paddleboards for the slow one, and a volleyball net on the sand.",
    goodFor: "Anyone who likes the water",
    facts: [{ label: "Water sports", value: "Jet ski, kayak, paddleboard" }, { label: "Price", value: "From AED 100" }],
    tags: ["Jet ski", "Kayak", "Paddleboard"], tint: "bg-leaf-pale",
  },
  {
    code: "10", name: "A sea that makes power",
    blurb: "The movement of the waves generates clean electricity.",
    detail: "Waves in the sea and water sports area turn small turbines, and the spinning generator makes electricity for lights, pumps and the waterway light show. It works alongside the solar panels and wind turbines.",
    goodFor: "Curious guests and school groups",
    facts: [{ label: "How", value: "Waves turn turbines" }, { label: "Powers", value: "Lights, pumps, light show" }],
    tags: ["Hydroelectricity"], tint: "bg-sun-pale",
  },
  {
    code: "11", name: "Sustainable farm",
    blurb: "Smart sensors grow crops while saving water.",
    detail: "The farm grows sweet dates, strawberries and garden vegetables for the kitchens, and chickens and goats are raised on the land. Smart drip irrigation gives plants only the water they need.",
    goodFor: "Guests who want to see where food comes from",
    facts: [{ label: "Watering", value: "Smart drip irrigation" }, { label: "Feeds", value: "Our own kitchens" }],
    tags: ["Farm-to-table"], tint: "bg-leaf-pale",
  },
  {
    code: "12", name: "Hydroponics and vertical garden",
    blurb: "Plants grow in nutrient-rich water, with no soil, in less space.",
    detail: "Growing without soil and stacking plants upwards means more food from less land and less water.",
    goodFor: "Gardeners and school groups",
    facts: [{ label: "Method", value: "Nutrient-rich water" }, { label: "Saves", value: "Space and soil" }],
    tags: ["No soil"], tint: "bg-sun-pale",
  },
  {
    code: "13", name: "Biocycle aquaculture",
    blurb: "Fish farming that recycles water and reuses nutrients.",
    detail: "Water and nutrients are cycled back through the system instead of being thrown away.",
    goodFor: "Curious guests",
    facts: [{ label: "Idea", value: "Recycle water and nutrients" }, { label: "Raises", value: "Fish" }],
    tags: ["Recycling"], tint: "bg-leaf-pale",
  },
  {
    code: "14", name: "Eco villas",
    blurb: "Comfortable stays that save electricity and water.",
    detail: "Private villas for business guests and families. In the Business Pack they come with a personal assistant and meeting room access.",
    goodFor: "Business guests and families",
    facts: [{ label: "Stay", value: "Whole private villa" }, { label: "Business Pack", value: "AED 3,499 a night" }],
    tags: ["Private villa"], tint: "bg-sun-pale",
  },
  {
    code: "15", name: "Living with altitude",
    blurb: "Raised homes with views and fresh air, leaving nature below.",
    detail: "Treehouses sit up in the branches, so the ground stays planted and guests get the view.",
    goodFor: "Nature lovers",
    facts: [{ label: "Stay", value: "Treehouses" }, { label: "Setting", value: "Among the trees" }],
    tags: ["Treehouses"], tint: "bg-leaf-pale",
  },
  {
    code: "16", name: "Pulley car park",
    blurb: "Pulleys lift and stack cars, keeping the land green.",
    detail: "Instead of a flat field of tarmac, pulleys lift and stack the cars in a fraction of the footprint, so the saved ground stays planted. Smart sensors run it, and engineers will inspect it before opening.",
    goodFor: "Everyone arriving by car",
    facts: [{ label: "Type", value: "Pulley stacking" }, { label: "Saves", value: "Ground for planting" }],
    tags: ["Saves land"], tint: "bg-sun-pale",
  },
  {
    code: "17", name: "Plant nursery and pottery studio",
    blurb: "Shape a clay pot and plant a seed in it.",
    detail: "The nursery raises plants for the gardens, and the studio lets guests make the pot first and fill it second. Workshops run for AED 75.",
    goodFor: "Families and school groups",
    facts: [{ label: "Workshop", value: "AED 75" }, { label: "You make", value: "A pot, then plant it" }],
    tags: ["Workshop"], tint: "bg-leaf-pale",
  },
  {
    code: "18", name: "Restaurants and cafés",
    blurb: "Fresh meals made with food from our own farm.",
    detail: "Meals use sweet dates, strawberries and garden vegetables grown on site. The garden shops serve fresh coconut water and homemade fruit lemonade. Three meals a day are part of the stay packages.",
    goodFor: "Every guest, all day",
    facts: [{ label: "Produce", value: "From our farm" }, { label: "In the packs", value: "Three meals a day" }],
    tags: ["Farm-to-table"], tint: "bg-sun-pale",
  },
  {
    code: "19", name: "STEM Kids Zone",
    blurb: "Hands-on science fun about energy, water and plants.",
    detail: "Children learn energy, water, plants and robots through hands-on experiments. It is built for school groups as much as for guests.",
    goodFor: "Children and school groups",
    facts: [{ label: "Topics", value: "Energy, water, plants, robots" }, { label: "Format", value: "Hands-on" }],
    tags: ["Kids", "Hands-on"], tint: "bg-leaf-pale",
  },
  {
    code: "20", name: "UAE corner",
    blurb: "The UAE's culture, heritage and work towards a sustainable future.",
    detail: "A corner of the resort for the country's culture and heritage, and for what the UAE is doing to build a sustainable future.",
    goodFor: "International visitors",
    facts: [{ label: "Theme", value: "Culture and heritage" }, { label: "Also", value: "Sustainable future" }],
    tags: ["Culture"], tint: "bg-sun-pale",
  },
];

export const LEARNING = [
  { tag: "Seed Library", title: "Borrow a seed, grow a plant", text: "Visitors borrow seeds, grow them at home or at school, and return new seeds from their plants." },
  { tag: "Pollinator Paradise", title: "Meet nature's helpers", text: "Learn the difference between self-pollination and cross-pollination, and try hand-pollinating flowers." },
  { tag: "Composting", title: "Food waste into rich soil", text: "Scraps from our kitchens go into compost and worm beds, and the soil goes back to the farms and gardens." },
  { tag: "For schools", title: "Seed planting for students", text: "Classes plant seeds from the library, record how they grow, and later plant the seedlings at SEED." },
];

export const SYSTEMS = [
  { label: "Energy", value: "Sun, wind, water", detail: "Solar panels, wind turbines, hydroelectricity and EcoBreeze cooling." },
  { label: "Water", value: "Recycled", detail: "Rainwater collection, water recycling and smart drip irrigation." },
  { label: "Waste", value: "Composted", detail: "Sorting, recycling, composting and vermicomposting of food scraps." },
  { label: "Transport", value: "Less land", detail: "A pulley car park, shaded paths and electric car charging." },
];

export const TARGETS = [
  { value: "30%", label: "less electricity from the grid" },
  { value: "40%", label: "less drinking water per guest per night" },
  { value: "80%", label: "of waste kept out of landfill" },
];

export const ARIA_CHIPS = ["Stays", "Attractions", "Dining", "Learning"];