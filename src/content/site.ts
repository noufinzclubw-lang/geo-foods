export const site = {
  name: "Geo Food Products",
  short: "Geo Foods",
  founded: 1987,
  founder: "George Varghese",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.geofoods.co.in").replace(/\/$/, ""),
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918943338872").replace(/\D/g, ""),
  /** TO CONFIRM: FSSAI requires the licence number to be displayed. The footer shows it once set. */
  fssai: "",
  address: {
    street: "Adooparambu, Muvattupuzha",
    district: "Ernakulam District",
    region: "Kerala",
    country: "South India",
    pin: "686 661",
  },
  phones: {
    sales: { label: "Sales", display: "+91 89433 38872", tel: "+918943338872" },
    care: { label: "Customer care", display: "+91 89433 38877", tel: "+918943338877" },
    office: { label: "Office", display: "+91 89433 38875", tel: "+918943338875" },
    md: { label: "Managing Director", display: "+91 89433 38871", tel: "+918943338871" },
  },
  emails: ["info@geofoods.co.in", "geofoodproducts@yahoo.com"],
  /** The Facebook icon stays hidden until this has a URL. */
  social: { facebook: "" },
};
export const mapQuery = encodeURIComponent("Geo Food Products, Adooparambu, Muvattupuzha, Kerala 686661");

export const copy = {
  hero: {
    lines: ["Make your", "day fruitful."],
    sub: "Fruit drinks and processed fruit from Muvattupuzha, Kerala. Since 1987.",
    mid: ["The King of Fruits,", "handled like one."],
  },
  story: "In 1987, George Varghese began with Kerala's pineapples. Today Geo makes, supplies and exports processed fruit products from the same ground.",
  process: [
    { title: "Picked by hand", body: "Fruit is hand-picked and comes to us direct from the farms." },
    { title: "Checked by agronomists", body: "Agronomists and food technologists monitor safety and hygiene at every stage." },
    { title: "Processed in a modern unit", body: "Food-processing specialists run our modern production unit." },
    { title: "Packed and shipped", body: "The same checks follow the fruit through packaging and logistics." },
  ],
  pineapple: {
    title: "Why we started with pineapple.",
    body: "Pineapple is our speciality. We call it the King of Fruits, and the fruit itself makes the case.",
    callouts: [
      { name: "Vitamin C", body: "Found in the fruit alongside vitamins A and B." },
      { name: "Bromelain", body: "The enzyme pineapple is known for." },
      { name: "Potassium", body: "One of its minerals, with calcium and magnesium." },
      { name: "Iron", body: "Also naturally present in the fruit." },
    ],
  },
  passion: { title: "Then passion fruit made an entrance.", body: "Planter's Passion is our passion fruit beverage, in a carton with its own straw." },
  bulk: {
    title: "Buying by the case or by the tonne?",
    body: "Tell us what you need and where it is going. Our sales team will reply with a quote.",
    buyers: ["Distributors", "Supermarkets", "Hotels and caterers", "Food manufacturers", "Exporters"],
    packing: "Pineapple, guava and mango pulp and juice blend is packed in 50 kg and 65 kg bulk packs.",
  },
  steps: [
    { title: "Send your enquiry", body: "Choose products and rough quantities, then send the details on WhatsApp." },
    { title: "Get a quote", body: "Our sales team replies with case sizes, availability and a price." },
    { title: "Confirm dispatch", body: "Agree the order and the delivery details with us directly." },
  ],
  faq: [
    { q: "What bulk pack sizes do you offer?", a: "The Mexica pulp and juice blend of pineapple, guava and mango comes in 50 kg and 65 kg bulk packing. Our drinks come in consumer packs." },
    { q: "What are the case sizes and minimum order?", a: "These depend on the product. Ask for case sizes in your enquiry and our sales team will confirm them with your quote." },
    { q: "Do you export?", a: "Yes. Geo Food Products is a manufacturer, supplier and exporter of processed fruit products. Tell us the destination country in your enquiry." },
    { q: "Which products can I order?", a: "Mexica Mango Drink, Mexica Apple Drink, Planter's Passion passion fruit beverage and the Mexica pulp and juice blend." },
    { q: "Where are you based?", a: "Adooparambu, Muvattupuzha, Ernakulam District, Kerala, India, PIN 686 661." },
  ],
};
