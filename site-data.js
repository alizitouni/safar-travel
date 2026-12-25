/* ============================================================
   SITE DATA: the file you edit to change names, prices and places.
   Used by index.html. The map shapes are in tunisia-map.js.

   brand / operator   names shown on the site.
   whatsapp           number for the WhatsApp buttons, no + sign.
   showPrices         false hides the group prices on the home page.
   emailjs / firebase where inquiries go (same accounts as before).
   odyssey            the tour: texts, prices, inclusions, route.
   PLACES             monuments per governorate. Each place:
                        n name, t type, d description,
                        ll [lat, lng] or null (no pin), u 1 = UNESCO, o 1 = on the Odyssey.
   ============================================================ */
window.SITE = {
  brand: { name: 'Safart Tunisie', tagline: 'Discover Tunisia' },
  operator: { name: 'Tunisian Blue Sky' },
  whatsapp: '21656977718',
  invoiceEmail: 'invoice@safarttunisie.com',   // quotes and invoices are sent from this address
  showPrices: true,
  emailjs: { publicKey: 'ASkbpub2K3PzOM8Tt', service: 'service_rijmnsv', template: 'template_20g010c' },
  firebase: {
    apiKey: 'AIzaSyBnmsBg4oWAMiNSB1KoKaNw1dEirQEGwnc',
    authDomain: 'safar-tours-1-1.firebaseapp.com',
    projectId: 'safar-tours-1-1',
    storageBucket: 'safar-tours-1-1.firebasestorage.app',
    messagingSenderId: '1089755853609',
    appId: '1:1089755853609:web:97cf0c4918a3bbbe87fd38'
  },
  odyssey: {
    title: 'The Tunisian Odyssey',
    subtitle: 'History, Desert and Mediterranean',
    badge: 'Grand Privilege Circuit',
    days: 13, nights: 12,
    intro: 'Thirteen days from Roman cities and Berber villages to the Sahara and the Mediterranean coast, with 4 and 5 star hotels, a private touring coach and a local guide. Designed for groups, and a natural winter escape.',
    pillars: [
      ['Heritage', 'Three thousand years of history, from Punic remains to Roman imperial cities.'],
      ['Immersion', 'The vastness of the Sahara, starry nights and lunar landscapes.'],
      ['Gentleness', 'A mild Mediterranean climate and an easy art of living.']
    ],
    regions: [
      { name: 'The North', days: 'Days 1 to 3', stops: 'Tunis · Bizerte',
        text: 'The medina of Tunis, the Bardo Museum with its Roman mosaics, and Bizerte with Cape Angela, the northernmost point of Africa. Carthage, Dougga, Kairouan and Sbeïtla are part of the route too.' },
      { name: 'The South-West', days: 'Days 4 to 6', stops: 'Tozeur · Douz',
        text: 'The mirages of Chott el-Jérid, a camel trek over the dunes of Douz and dinner at a Saharan camp. A 4x4 day takes you to the mountain oases of Chebika, Tamerza and Midès, and to the lunar landscapes of Ong Jemel.' },
      { name: 'The South-East', days: 'Days 7 to 9', stops: 'Matmata · Djerba',
        text: 'Troglodyte homes at Matmata, the fortified granaries of Ksar Hadada and Berber villages carved into the Dahar hills. Then Djerba: the street art of Erriadh, the Ghriba synagogue and the potters of Guellala.' },
      { name: 'East Coast and Cap Bon', days: 'Days 10 to 13', stops: 'Sfax · Sousse · Hammamet',
        text: 'The Roman amphitheatre of El Jem, Sousse, Mahdia and the Port El Kantaoui marina, then Nabeul’s ceramics and a fortress above the waves. The tour ends with a morning in Sidi Bou Saïd and a last breakfast facing the Bay of Tunis.' }
    ],
    prices: [
      { label: 'Group of 10', free: '+ 1 free place', usd: 3515 },
      { label: 'Group of 15', free: '+ 1 free place', usd: 3310, featured: true },
      { label: 'Group of 20', free: '+ 1 free place', usd: 3166 }
    ],
    singleSupplementUsd: 720,
    priceNote: 'Per person, in US dollars, based on a double or twin room. International flights are not included.',
    included: [
      'Accommodation for 12 nights in superior 4 and 5 star hotels',
      'Full transportation: grand touring coach, plus 4x4 vehicles for the oases',
      'Daily breakfasts and lunches',
      'Professional English or French speaking guide',
      'Exclusive dinner at the Saharan camp in Douz',
      'All entrance fees: archaeological sites, museums and the camel trek',
      'Private airport transfers',
      'Mineral water: one bottle a day on the coach, plus water at meals'
    ],
    excluded: [
      'International flights and airport taxes',
      'Dinners on your own (depending on the hotel plan) and drinks other than mineral water',
      'Personal expenses such as souvenirs and laundry',
      'Customary tips for the guide and driver (suggested budget: 6 USD per person per day)'
    ],
    stays: [
      ['Five-star, city and coast', 'Sheraton Tunis, Radisson Blu Djerba and Sfax, Sousse Pearl Marriott, Oceana Hammamet'],
      ['Charming boutique hotels', 'Dar Saïd in Sidi Bou Saïd, La Kasbah in Kairouan, Diar El Barbar in Matmata'],
      ['Saharan luxury', 'The Mora Sahara in Tozeur, Camp Abdelmoula in Douz']
    ],
    // Indicative route drawn on the map: [name, lat, lng]
    route: [
      ['Tunis', 36.80, 10.18], ['Bizerte', 37.27, 9.87], ['Dougga', 36.42, 9.22], ['Kairouan', 35.68, 10.10],
      ['Sbeïtla', 35.24, 9.12], ['Tozeur', 33.92, 8.13], ['Douz', 33.46, 9.02], ['Matmata', 33.54, 9.97],
      ['Tataouine', 32.93, 10.45], ['Djerba', 33.81, 10.86], ['Sfax', 34.74, 10.76], ['El Jem', 35.30, 10.71],
      ['Sousse', 35.83, 10.64], ['Hammamet', 36.40, 10.61], ['Cap Bon', 36.84, 11.10], ['Sidi Bou Saïd', 36.87, 10.34]
    ]
  }
};

window.PLACES = {
 "Tunis": {
  "id": "TUN.001.001",
  "ar": "تونس",
  "odyssey": "North",
  "note": "Home to Carthage, the medina and Sidi Bou Saïd. Most first-time visitors start here.",
  "sites": [
   {
    "n": "Carthage",
    "t": "punic",
    "d": "Phoenician-founded city that became a Roman power. Walk the Antonine Baths and Byrsa Hill.",
    "ll": [
     36.847,
     10.3129
    ],
    "u": 1,
    "o": 1
   },
   {
    "n": "Sidi Bou Saïd",
    "t": "coast",
    "d": "Blue-and-white clifftop village above the Bay of Tunis, with cobbled lanes, cafés and sea views.",
    "ll": [
     36.8698,
     10.341
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Medina of Tunis",
    "t": "islamic",
    "d": "The old city, with the Zitouna Mosque at its heart, covered souks and historic palaces.",
    "ll": [
     36.799,
     10.1701
    ],
    "u": 1,
    "o": 1
   },
   {
    "n": "Bardo National Museum",
    "t": "museum",
    "d": "One of the richest collections of Roman mosaics anywhere, in a former beylical palace.",
    "ll": [
     36.8087,
     10.1353
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Zitouna Mosque",
    "t": "islamic",
    "d": "The medina’s great mosque and a centre of learning for centuries.",
    "ll": [
     36.7972,
     10.1711
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Ennejma Ezzahra Palace",
    "t": "heritage",
    "d": "Baron d’Erlanger’s Andalusian-style palace in Sidi Bou Saïd, now a centre for Arab and Mediterranean music.",
    "ll": [
     36.8668,
     10.3457
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Ariana": {
  "id": "TUN.001.002",
  "ar": "أريانة",
  "odyssey": "",
  "note": "Mostly residential, just north of Tunis. A few quiet historic sites.",
  "sites": [
   {
    "n": "Roman aqueduct remains",
    "t": "roman",
    "d": "Stretches of the aqueduct that once carried water from Zaghouan to Carthage.",
    "ll": [
     36.862,
     10.2501
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Castra Cornelia",
    "t": "roman",
    "d": "Roman camp site linked to Scipio’s landing in Africa in 204 BC.",
    "ll": [
     37.0617,
     10.1162
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Borj Baccouche Palace",
    "t": "heritage",
    "d": "A historic palace near central Ariana.",
    "ll": [
     36.8525,
     10.196
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Ben Arous": {
  "id": "TUN.001.003",
  "ar": "بن عروس",
  "odyssey": "",
  "note": "South of Tunis, with Roman remains that are easy to combine with a city stay.",
  "sites": [
   {
    "n": "Oudna (Uthina)",
    "t": "roman",
    "d": "Roman town with an amphitheatre and large cisterns, close to Tunis.",
    "ll": [
     36.6085,
     10.1717
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Zaghouan aqueduct",
    "t": "roman",
    "d": "Arches of the Roman aqueduct that supplied Carthage.",
    "ll": [
     36.6161,
     10.1342
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Mohamedia Palace",
    "t": "heritage",
    "d": "Ruined 19th-century beylical palace.",
    "ll": [
     36.6775,
     10.1536
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "La Manouba": {
  "id": "TUN.001.004",
  "ar": "منوبة",
  "odyssey": "",
  "note": "Quiet countryside west of Tunis along the Medjerda valley.",
  "sites": [
   {
    "n": "Thuburbo Minus",
    "t": "roman",
    "d": "Small Roman town in the Medjerda valley near Tebourba.",
    "ll": [
     36.8282,
     9.8411
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Kobbet El Nhas Palace",
    "t": "heritage",
    "d": "A historic palace in the Manouba area.",
    "ll": [
     36.809,
     10.0944
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Nabeul": {
  "id": "TUN.001.005",
  "ar": "نابل",
  "odyssey": "East coast & Cap Bon",
  "note": "The Cap Bon peninsula: beaches, pottery and Punic ruins.",
  "sites": [
   {
    "n": "Kerkouane",
    "t": "punic",
    "d": "Rare Punic town abandoned in the 3rd century BC, with homes and bathrooms still readable.",
    "ll": [
     36.9464,
     11.0992
    ],
    "u": 1,
    "o": 0
   },
   {
    "n": "Kelibia Fort",
    "t": "heritage",
    "d": "Hilltop fortress overlooking the sea at the tip of Cap Bon.",
    "ll": [
     36.8378,
     11.1158
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Hammamet Medina and Kasbah",
    "t": "coast",
    "d": "Whitewashed old town and kasbah right on the seafront.",
    "ll": [
     36.3998,
     10.615
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Nabeul pottery and markets",
    "t": "experience",
    "d": "Tunisia’s ceramics capital, with workshops and a big Friday market.",
    "ll": [
     36.4513,
     10.7357
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Pupput",
    "t": "roman",
    "d": "Roman town with mosaics, on the edge of Hammamet.",
    "ll": [
     36.3929,
     10.5626
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Zaghouan": {
  "id": "TUN.001.006",
  "ar": "زغوان",
  "odyssey": "",
  "note": "Roman temples and water works in the hills south of Tunis.",
  "sites": [
   {
    "n": "Thuburbo Majus",
    "t": "roman",
    "d": "Large Roman city with a Capitol, baths and mosaics.",
    "ll": [
     36.4025,
     9.9031
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Temple of the Waters",
    "t": "roman",
    "d": "Roman water sanctuary at the source of the Carthage aqueduct.",
    "ll": [
     36.387,
     10.1312
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Abbir Maius",
    "t": "roman",
    "d": "Roman town site in the Zaghouan countryside.",
    "ll": [
     36.374,
     10.0088
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Bizerte": {
  "id": "TUN.001.007",
  "ar": "بنزرت",
  "odyssey": "North",
  "note": "Tunisia’s northern tip: lagoons, old port and Phoenician Utica.",
  "sites": [
   {
    "n": "Ichkeul National Park",
    "t": "nature",
    "d": "Lake and wetland where migratory birds winter.",
    "ll": [
     37.1234,
     9.6554
    ],
    "u": 1,
    "o": 0
   },
   {
    "n": "Utica",
    "t": "punic",
    "d": "Phoenician port town said to predate Carthage, later a Roman city with mosaics.",
    "ll": [
     37.055,
     10.0611
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Bizerte Old Port and Kasbah",
    "t": "coast",
    "d": "Fishing-boat harbour framed by the old kasbah and ramparts.",
    "ll": [
     37.276,
     9.8745
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Ras Angela",
    "t": "nature",
    "d": "The northernmost point of Africa.",
    "ll": [
     37.345,
     9.743
    ],
    "u": 0,
    "o": 1
   }
  ]
 },
 "Béja": {
  "id": "TUN.002.001",
  "ar": "باجة",
  "odyssey": "En route",
  "note": "Green hills and one of Africa’s finest Roman sites.",
  "sites": [
   {
    "n": "Dougga",
    "t": "roman",
    "d": "The best-preserved Roman small city in North Africa, with a theatre and Capitol.",
    "ll": [
     36.4233,
     9.2203
    ],
    "u": 1,
    "o": 1
   },
   {
    "n": "Libyco-Punic Mausoleum",
    "t": "punic",
    "d": "Funerary tower from the Numidian period, near Dougga.",
    "ll": [
     36.4203,
     9.2202
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Testour Great Mosque",
    "t": "islamic",
    "d": "Distinctive mosque in a town founded by Andalusian refugees.",
    "ll": [
     36.5539,
     9.4468
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Jendouba": {
  "id": "TUN.002.002",
  "ar": "جندوبة",
  "odyssey": "",
  "note": "Forested hills, Roman marble quarries and a Genoese fort.",
  "sites": [
   {
    "n": "Bulla Regia",
    "t": "roman",
    "d": "Roman city famous for villas built underground to escape the heat.",
    "ll": [
     36.5589,
     8.757
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Chemtou (Simitthus)",
    "t": "roman",
    "d": "Roman town beside the quarries of Numidian yellow marble.",
    "ll": [
     36.4919,
     8.5762
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Tabarka Genoese Fort",
    "t": "coast",
    "d": "Fort on a rocky islet at Tabarka.",
    "ll": [
     36.9653,
     8.7587
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "El Feija National Park",
    "t": "nature",
    "d": "Cork-oak forest park near the Algerian border.",
    "ll": [
     36.5,
     8.3333
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Le Kef": {
  "id": "TUN.002.003",
  "ar": "الكاف",
  "odyssey": "",
  "note": "A hill town with an old kasbah and wild landscapes.",
  "sites": [
   {
    "n": "Kasbah of Le Kef",
    "t": "heritage",
    "d": "Fortress above the old town with wide views.",
    "ll": [
     36.182,
     8.7127
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Table of Jugurtha",
    "t": "nature",
    "d": "Dramatic flat-topped mesa named after the Numidian king Jugurtha.",
    "ll": [
     35.7443,
     8.379
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Ellès Megaliths",
    "t": "heritage",
    "d": "Ancient stone tombs in the countryside.",
    "ll": [
     35.9466,
     9.0973
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Althiburos",
    "t": "roman",
    "d": "Roman town site with a theatre and baths.",
    "ll": [
     35.8734,
     8.7869
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Siliana": {
  "id": "TUN.002.004",
  "ar": "سليانة",
  "odyssey": "",
  "note": "High steppe country with remote Roman towns.",
  "sites": [
   {
    "n": "Makthar (Mactaris)",
    "t": "roman",
    "d": "Roman and Numidian city on the high plateau, with baths and a museum.",
    "ll": [
     35.8556,
     9.2064
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Arch of Trajan, Makthar",
    "t": "roman",
    "d": "Triumphal arch at the entrance of the Roman town.",
    "ll": [
     35.8533,
     9.208
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Musti",
    "t": "roman",
    "d": "Roman town with a triumphal arch and fortress remains.",
    "ll": [
     36.41,
     9.0833
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Thacia",
    "t": "roman",
    "d": "Roman site in the Siliana countryside.",
    "ll": [
     36.3028,
     9.0503
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Sousse": {
  "id": "TUN.003.001",
  "ar": "سوسة",
  "odyssey": "East coast & Cap Bon",
  "note": "The Pearl of the Sahel: a walled medina, beaches and a marina.",
  "sites": [
   {
    "n": "Medina of Sousse",
    "t": "islamic",
    "d": "Walled old town with a kasbah, a ribat and a Great Mosque.",
    "ll": [
     35.8278,
     10.6386
    ],
    "u": 1,
    "o": 1
   },
   {
    "n": "Ribat of Sousse",
    "t": "islamic",
    "d": "Early Islamic fortress-monastery with a tower for views over the medina.",
    "ll": [
     35.8277,
     10.6388
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Great Mosque of Sousse",
    "t": "islamic",
    "d": "Austere Aghlabid-era mosque from the 9th century.",
    "ll": [
     35.8269,
     10.6397
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Catacombs of Sousse",
    "t": "roman",
    "d": "Early Christian underground burial galleries.",
    "ll": [
     35.8181,
     10.6265
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Takrouna",
    "t": "berber",
    "d": "Hilltop Berber village with wide views.",
    "ll": [
     36.15,
     10.3275
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Port El Kantaoui",
    "t": "coast",
    "d": "Marina resort built in a Moorish style.",
    "ll": [
     35.8924,
     10.5946
    ],
    "u": 0,
    "o": 1
   }
  ]
 },
 "Monastir": {
  "id": "TUN.003.002",
  "ar": "المنستير",
  "odyssey": "",
  "note": "Coastal fortresses and the home town of Habib Bourguiba.",
  "sites": [
   {
    "n": "Ribat of Monastir",
    "t": "islamic",
    "d": "Coastal fortress-monastery that appeared in Monty Python’s Life of Brian.",
    "ll": [
     35.7762,
     10.8329
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Bourguiba Mausoleum",
    "t": "heritage",
    "d": "Golden-domed mausoleum of Tunisia’s first president.",
    "ll": [
     35.7777,
     10.8285
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Great Mosque of Monastir",
    "t": "islamic",
    "d": "Aghlabid-era mosque close to the ribat.",
    "ll": [
     35.7756,
     10.8336
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Ribat of Lamta",
    "t": "islamic",
    "d": "Smaller coastal ribat south of Monastir.",
    "ll": [
     35.6762,
     10.882
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Mahdia": {
  "id": "TUN.003.003",
  "ar": "المهدية",
  "odyssey": "East coast & Cap Bon",
  "note": "A Fatimid capital on a peninsula, and the great amphitheatre of El Jem.",
  "sites": [
   {
    "n": "El Jem Amphitheatre",
    "t": "roman",
    "d": "One of the largest Roman amphitheatres ever built, remarkably intact.",
    "ll": [
     35.2964,
     10.7069
    ],
    "u": 1,
    "o": 1
   },
   {
    "n": "Great Mosque of Mahdia",
    "t": "islamic",
    "d": "Fatimid-era mosque founded in the early 10th century.",
    "ll": [
     35.5039,
     11.0721
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Skifa El Kahla",
    "t": "islamic",
    "d": "The “dark vestibule”, a Fatimid gateway into the old town.",
    "ll": [
     35.5039,
     11.0686
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Borj El Kebir",
    "t": "heritage",
    "d": "Fortress overlooking the Mahdia peninsula.",
    "ll": [
     35.5053,
     11.0763
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Salakta (Sullecthum)",
    "t": "roman",
    "d": "Roman coastal town with a seafront site.",
    "ll": [
     35.3923,
     11.0484
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Kairouan": {
  "id": "TUN.004.001",
  "ar": "القيروان",
  "odyssey": "En route",
  "note": "The spiritual capital of Tunisia and one of Islam’s holy cities.",
  "sites": [
   {
    "n": "Great Mosque of Kairouan",
    "t": "islamic",
    "d": "One of the oldest and most influential mosques in North Africa, founded in 670.",
    "ll": [
     35.6814,
     10.1039
    ],
    "u": 1,
    "o": 1
   },
   {
    "n": "Aghlabid Basins",
    "t": "islamic",
    "d": "9th-century water reservoirs engineered to supply the city.",
    "ll": [
     35.6865,
     10.0956
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Mosque of the Three Doors",
    "t": "islamic",
    "d": "Founded in 866, known for its carved façade.",
    "ll": [
     35.677,
     10.1029
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Barber’s Mausoleum",
    "t": "islamic",
    "d": "Tiled shrine of a companion of the Prophet.",
    "ll": [
     35.6819,
     10.0905
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Raqqada",
    "t": "islamic",
    "d": "Ruins of an Aghlabid palace city south of Kairouan.",
    "ll": [
     35.5962,
     10.0569
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Kasserine": {
  "id": "TUN.004.002",
  "ar": "القصرين",
  "odyssey": "En route",
  "note": "Roman towns at the edge of the steppe and the Algerian border.",
  "sites": [
   {
    "n": "Sbeïtla (Sufetula)",
    "t": "roman",
    "d": "Roman forum with three adjacent temples at the edge of the steppe.",
    "ll": [
     35.2404,
     9.1203
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Haidra (Ammaedara)",
    "t": "roman",
    "d": "Roman and Byzantine town near the Algerian border.",
    "ll": [
     35.5672,
     8.4597
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Thelepte",
    "t": "roman",
    "d": "Roman city ruins in the steppe.",
    "ll": [
     34.9665,
     8.5845
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Mausoleum of the Flavii",
    "t": "roman",
    "d": "Roman funerary monument in Kasserine.",
    "ll": [
     35.1738,
     8.798
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Sidi Bouzid": {
  "id": "TUN.004.003",
  "ar": "سيدي بوزيد",
  "odyssey": "",
  "note": "Few listed monuments here. Ask us about stops nearby.",
  "sites": [
   {
    "n": "Bouhedma National Park",
    "t": "nature",
    "d": "Arid acacia-savanna park with reintroduced wildlife.",
    "ll": [
     34.4167,
     9.5
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Sfax": {
  "id": "TUN.003.004",
  "ar": "صفاقس",
  "odyssey": "East coast & Cap Bon",
  "note": "Tunisia’s second city, with a working medina that feels lived in.",
  "sites": [
   {
    "n": "Medina of Sfax",
    "t": "islamic",
    "d": "Walled old town founded in the 9th century, with its gates and souks.",
    "ll": [
     34.7339,
     10.7608
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Great Mosque of Sfax",
    "t": "islamic",
    "d": "The medina’s central mosque, dating to the 9th century.",
    "ll": [
     34.736,
     10.7608
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Kasbah of Sfax",
    "t": "heritage",
    "d": "Fortress inside the medina walls.",
    "ll": null,
    "u": 0,
    "o": 0
   },
   {
    "n": "Kerkennah Islands",
    "t": "coast",
    "d": "Quiet fishing archipelago reached by ferry from Sfax.",
    "ll": [
     34.7167,
     11.1833
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Thyna (Thaenae)",
    "t": "roman",
    "d": "Roman coastal site south of Sfax.",
    "ll": [
     34.6593,
     10.709
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Gabès": {
  "id": "TUN.005.001",
  "ar": "قابس",
  "odyssey": "South-East",
  "note": "Where the desert meets the sea, and the home of the troglodyte houses.",
  "sites": [
   {
    "n": "Matmata",
    "t": "berber",
    "d": "Underground homes dug into pits. Hotel Sidi Driss was a Star Wars set.",
    "ll": [
     33.544,
     9.969
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Tamezret",
    "t": "berber",
    "d": "Berber mountain village near Matmata.",
    "ll": null,
    "u": 0,
    "o": 0
   },
   {
    "n": "Gabès Oasis",
    "t": "nature",
    "d": "A rare coastal oasis on the Mediterranean.",
    "ll": [
     33.8773,
     10.077
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Mareth Line",
    "t": "heritage",
    "d": "Second World War defensive line fought over in 1943.",
    "ll": [
     33.6333,
     10.3
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Médenine": {
  "id": "TUN.005.002",
  "ar": "مدنين",
  "odyssey": "South-East",
  "note": "Includes Djerba, a UNESCO World Heritage site since 2023.",
  "sites": [
   {
    "n": "Erriadh (Djerbahood)",
    "t": "experience",
    "d": "Village whose walls became an open-air street-art gallery in 2014.",
    "ll": [
     33.8,
     10.86
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "El Ghriba Synagogue",
    "t": "heritage",
    "d": "Historic synagogue and a major pilgrimage site.",
    "ll": [
     33.8139,
     10.8594
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Guellala",
    "t": "experience",
    "d": "Pottery village where clay is still shaped by hand.",
    "ll": null,
    "u": 0,
    "o": 1
   },
   {
    "n": "Borj El Kebir, Houmt Souk",
    "t": "heritage",
    "d": "Fortress on the harbour of Djerba’s main town.",
    "ll": [
     33.8839,
     10.8603
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Gigthis",
    "t": "roman",
    "d": "Roman port town on the mainland coast.",
    "ll": [
     33.5389,
     10.6733
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Tataouine": {
  "id": "TUN.005.003",
  "ar": "تطاوين",
  "odyssey": "South-East",
  "note": "Fortified granaries and Berber villages carved into the Dahar hills.",
  "sites": [
   {
    "n": "Ksar Ouled Soltane",
    "t": "berber",
    "d": "One of the best-preserved fortified granaries (ghorfas).",
    "ll": [
     32.7885,
     10.5146
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Ksar Hadada",
    "t": "berber",
    "d": "Granary village used as a Star Wars set.",
    "ll": [
     33.1003,
     10.3141
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Chenini",
    "t": "berber",
    "d": "Berber village carved into the Dahar rock, with a white mosque.",
    "ll": [
     32.9123,
     10.2621
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Douiret",
    "t": "berber",
    "d": "Another hilltop Berber village with cave dwellings.",
    "ll": null,
    "u": 0,
    "o": 1
   }
  ]
 },
 "Gafsa": {
  "id": "TUN.006.001",
  "ar": "قفصة",
  "odyssey": "",
  "note": "A mining region with a vintage train ride through a canyon.",
  "sites": [
   {
    "n": "Roman Pools of Gafsa",
    "t": "roman",
    "d": "Ancient pools fed by hot springs in the town centre.",
    "ll": [
     34.4157,
     8.7869
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Lézard Rouge train",
    "t": "experience",
    "d": "Vintage beylical train through the Seldja Gorge, from Metlaoui.",
    "ll": [
     34.3226,
     8.4001
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "El Mekta",
    "t": "heritage",
    "d": "Prehistoric site tied to the Capsian culture, named after Gafsa’s ancient name.",
    "ll": [
     34.5289,
     8.7311
    ],
    "u": 0,
    "o": 0
   }
  ]
 },
 "Tozeur": {
  "id": "TUN.006.002",
  "ar": "توزر",
  "odyssey": "South-West",
  "note": "Palm groves, brick architecture and the film-set dunes of the Sahara.",
  "sites": [
   {
    "n": "Ouled el-Hadef old quarter",
    "t": "islamic",
    "d": "Old town built from patterned yellow brick.",
    "ll": [
     33.9197,
     8.1335
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Chebika, Tamerza and Midès",
    "t": "nature",
    "d": "Mountain oases with waterfalls and canyons near the Algerian border.",
    "ll": null,
    "u": 0,
    "o": 1
   },
   {
    "n": "Ong Jemel",
    "t": "experience",
    "d": "Camel-neck rock formation in the dunes, used as a Star Wars location.",
    "ll": null,
    "u": 0,
    "o": 1
   },
   {
    "n": "Tozeur Palm Grove",
    "t": "nature",
    "d": "Irrigated oasis gardens beneath thousands of date palms.",
    "ll": null,
    "u": 0,
    "o": 0
   }
  ]
 },
 "Kebili": {
  "id": "TUN.006.003",
  "ar": "قبلي",
  "odyssey": "South-West",
  "note": "The gateway to the Sahara, with a huge salt lake and the dunes of Douz.",
  "sites": [
   {
    "n": "Douz",
    "t": "experience",
    "d": "Gateway to the Sahara. Camel treks over the dunes.",
    "ll": [
     33.458,
     9.0215
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Chott el-Jérid",
    "t": "nature",
    "d": "Vast salt lake known for its mirages and pink-white flats.",
    "ll": [
     33.7,
     8.4333
    ],
    "u": 0,
    "o": 1
   },
   {
    "n": "Jbil National Park",
    "t": "nature",
    "d": "Large desert park on the edge of the Grand Erg.",
    "ll": [
     33.017,
     9.0995
    ],
    "u": 0,
    "o": 0
   },
   {
    "n": "Turris Tamalleni",
    "t": "roman",
    "d": "Roman fortress site near the oasis of Telmine.",
    "ll": [
     33.7167,
     8.9207
    ],
    "u": 0,
    "o": 0
   }
  ]
 }
};
