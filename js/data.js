// Demo/sample data — clearly labelled. Prices in PKR, per person.
const CITIES = [
  { name: "Hunza", tagline: "Pahaar aur apricot valleys" },
  { name: "Skardu", tagline: "Jheelon ka shehar" },
  { name: "Murree", tagline: "Barf aur pine ke jungle" },
  { name: "Swat", tagline: "Pakistan ki Switzerland" },
  { name: "Karachi", tagline: "Samundar aur city lights" },
  { name: "Lahore", tagline: "Dilwalon ka shehar" }
];

const PACKAGES = [
  {
    id: "hunza-5",
    city: "Hunza",
    title: "Hunza Valley 5 Din",
    days: 5,
    price: 38000,
    image: "https://images.unsplash.com/photo-1586455339084-e4a5a2a2b8d9?w=800&q=60",
    alt: "Hunza valley ke pahaar",
    places: ["Gilgit", "Karimabad", "Baltit Fort", "Attabad Lake", "Khunjerab Pass"],
    hotel: "3-star hotel (2 sharing rooms)",
    transport: "AC Coaster / Grand Cabin, Rawalpindi se",
    khana: true,
    plan: [
      "Rawalpindi se raat ko departure, raasta safar",
      "Gilgit pohanchao, hotel check-in, local sightseeing",
      "Karimabad: Baltit Fort aur Altit Fort visit",
      "Attabad Lake boating aur Khunjerab Pass day trip",
      "Wapsi safar, shaam ko Rawalpindi"
    ]
  },
  {
    id: "skardu-6",
    city: "Skardu",
    title: "Skardu & Deosai 6 Din",
    days: 6,
    price: 55000,
    image: "https://images.unsplash.com/photo-1533147252708-8be4ff8d346f?w=800&q=60",
    alt: "Skardu ki jheel aur pahaar",
    places: ["Skardu", "Shangrila Lake", "Deosai Plains", "Cold Desert", "Shigar Fort"],
    hotel: "3-star hotel + Deosai camp",
    transport: "AC Coaster + 4x4 jeeps Deosai ke liye",
    khana: true,
    plan: [
      "Rawalpindi se raat ko departure",
      "Skardu pohanchao, hotel check-in, Shangrila Lake",
      "Deosai Plains full day trip (jeeps)",
      "Cold Desert aur Shigar Fort visit",
      "Sarfaranga sand dunes aur local bazaar",
      "Wapsi safar, shaam ko Rawalpindi"
    ]
  },
  {
    id: "murree-3",
    city: "Murree",
    title: "Murree & Galiyat 3 Din",
    days: 3,
    price: 18000,
    image: "https://images.unsplash.com/photo-1605640840605-14ac1855827f?w=800&q=60",
    alt: "Murree ke pahaari jungle",
    places: ["Murree Mall Road", "Patriata", "Nathia Gali", "Ayubia"],
    hotel: "2-star hotel (family rooms)",
    transport: "AC bus, Lahore/Islamabad se",
    khana: false,
    plan: [
      "Raat ko departure, subah Murree pohanchao",
      "Mall Road, Patriata chair lift, Nathia Gali",
      "Ayubia National Park, shaam ko wapsi"
    ]
  },
  {
    id: "swat-4",
    city: "Swat",
    title: "Swat & Kalam 4 Din",
    days: 4,
    price: 26000,
    image: "https://images.unsplash.com/photo-1595086485035-31a0263a2f42?w=800&q=60",
    alt: "Swat valley ki sabz wadi",
    places: ["Mingora", "Malam Jabba", "Kalam", "Mahodand Lake"],
    hotel: "3-star hotel, Kalam mein guest house",
    transport: "AC Coaster + jeep Kalam ke liye",
    khana: true,
    plan: [
      "Raat ko departure, subah Mingora",
      "Malam Jabba ski resort aur chair lift",
      "Kalam pohanchao, hotel check-in, Swat River walk",
      "Mahodand Lake day trip, raat ko wapsi"
    ]
  },
  {
    id: "karachi-2",
    city: "Karachi",
    title: "Karachi City Tour 2 Din",
    days: 2,
    price: 15000,
    image: "https://images.unsplash.com/photo-1595909245968-f882d6cdfa9d?w=800&q=60",
    alt: "Karachi ka samundar",
    places: ["Clifton Beach", "Dolmen Mall", "Quaid's Mausoleum", "Port Grand"],
    hotel: "3-star hotel, sea-view option",
    transport: "Private car, city tour included",
    khana: false,
    plan: [
      "Subah pohanchao, hotel check-in, Clifton Beach aur mall",
      "Quaid's Mausoleum, Port Grand, shaam ko wapsi"
    ]
  },
  {
    id: "lahore-2",
    city: "Lahore",
    title: "Lahore Heritage 2 Din",
    days: 2,
    price: 12000,
    image: "https://images.unsplash.com/photo-1586877936254-87973d02e0b7?w=800&q=60",
    alt: "Lahore ka Badshahi Masjid",
    places: ["Badshahi Masjid", "Lahore Fort", "Anarkali Bazaar", "Food Street"],
    hotel: "3-star hotel, city centre",
    transport: "Private car, city tour included",
    khana: true,
    plan: [
      "Badshahi Masjid, Lahore Fort, Anarkali Bazaar",
      "Walled City food tour, shaam ko wapsi"
    ]
  }
];

const REVIEWS = [
  { name: "Ahmed Raza", city: "Hunza tour", stars: 5, text: "Hotel aur transport dono first class the. Guide ne Attabad Lake par bohat achi photos banwaeen. Zindagi mein dobara SafarTravels ke sath jaunga." },
  { name: "Fatima Khan", city: "Skardu tour", stars: 5, text: "Family ke sath gaye the, sab kuch time par mila. Khana ghar jaisa tha aur Deosai ka trip yaadgaar raha." },
  { name: "Bilal Hussain", city: "Swat tour", stars: 4, text: "Kalam ka hotel thora simple tha lekin overall tour value for money. Mahodand Lake kamaal ki jagah hai." }
];

const FAQS = [
  { q: "Booking kaise karte hain?", a: "Package par 'Book karein' dabayein, form bharein — total price khud calculate hoga aur aapko reference number mil jayega. Humari team phir call karegi (demo website hai, koi real booking nahi hoti)." },
  { q: "Khana included hota hai?", a: "Har package ke details mein 'Khana' ka status likha hai. Zyada tar northern tours mein breakfast + dinner included hai; city tours mein optional." },
  { q: "Payment ka tareeqa kya hai?", a: "Demo website hai, is liye koi payment nahi li jati. Real business mein hum 30% advance aur baqi departure se pehle lete hain." },
  { q: "Bachon ki price kitni hai?", a: "5 saal se kam bachay 50% discount par, 5-10 saal 25% discount par (demo policy)." },
  { q: "Cancellation policy kya hai?", a: "Departure se 7 din pehle cancel karein to full refund, 3 din pehle 50%, uske baad no refund (demo policy)." }
];