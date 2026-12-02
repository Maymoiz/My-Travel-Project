const G = {
"South Africa":{f:"🇿🇦",cap:"Pretoria, Cape Town, Bloemfontein",cur:"Rand (ZAR)",lang:"11 official languages incl. English, Zulu, Xhosa, Afrikaans",best:"May–Sep for safaris, Nov–Mar for beaches",
 cities:[["Cape Town",["Table Mountain","Robben Island","Cape Point","V&A Waterfront"]],["Johannesburg",["Apartheid Museum","Soweto tour","Constitution Hill"]],["Durban",["Golden Mile beachfront","uShaka Marine World"]],["Kruger area",["Kruger National Park","Blyde River Canyon"]]],
 hotels:[["One&Only Cape Town","Cape Town","Luxury"],["The Saxon Hotel","Johannesburg","Luxury"],["The Oyster Box","Umhlanga, Durban","Luxury"]],
 tr:["Fly between Johannesburg, Cape Town and Durban on domestic flights","Gautrain links Johannesburg, Pretoria and OR Tambo airport","MyCiTi buses serve central Cape Town","Ride-hailing apps work in the big cities; car hire is easiest for Kruger and the Garden Route (drive on the left)"]},
"Zimbabwe":{f:"🇿🇼",cap:"Harare",cur:"US dollar and Zimbabwe Gold (ZiG)",lang:"English, Shona, Ndebele",best:"May–Oct (dry season)",
 cities:[["Victoria Falls",["Victoria Falls National Park","Zambezi sunset cruise","Victoria Falls Bridge"]],["Harare",["National Gallery of Zimbabwe","Mukuvisi Woodlands"]],["Bulawayo",["Matobo Hills","Khami Ruins"]],["Elsewhere",["Great Zimbabwe (Masvingo)","Hwange National Park","Lake Kariba"]]],
 hotels:[["The Victoria Falls Hotel","Victoria Falls","Luxury"],["Meikles Hotel","Harare","Upscale"]],
 tr:["International flights land in Harare and Victoria Falls","Intercity coaches connect Harare, Bulawayo and Victoria Falls","Kombis (minibuses) are the cheapest local option","Hire a car or a guide for the national parks"]},
"Kenya":{f:"🇰🇪",cap:"Nairobi",cur:"Kenyan shilling (KES)",lang:"English, Swahili",best:"Jul–Oct for the Great Migration",
 cities:[["Nairobi",["Nairobi National Park","Giraffe Centre","Karen Blixen Museum"]],["Maasai Mara",["Great Migration river crossings","Game drives","Maasai village visits"]],["Mombasa",["Fort Jesus","Diani Beach (south coast)"]],["Amboseli",["Elephants with Mount Kilimanjaro views"]]],
 hotels:[["Giraffe Manor","Nairobi","Luxury"],["Fairmont The Norfolk","Nairobi","Upscale"]],
 tr:["Madaraka Express train runs Nairobi–Mombasa","Small planes fly to the Maasai Mara airstrips","Matatus are cheap but crowded","Ride-hailing apps work in Nairobi"]},
"Egypt":{f:"🇪🇬",cap:"Cairo",cur:"Egyptian pound (EGP)",lang:"Arabic",best:"Oct–Apr (cooler)",
 cities:[["Cairo",["Pyramids of Giza","Egyptian Museum","Khan el-Khalili bazaar"]],["Luxor",["Karnak Temple","Valley of the Kings"]],["Aswan",["Philae Temple","Day trip to Abu Simbel"]],["Red Sea",["Snorkelling and diving near Hurghada"]]],
 hotels:[["Marriott Mena House","Giza","Upscale"],["Sofitel Winter Palace","Luxor","Luxury"],["Sofitel Legend Old Cataract","Aswan","Luxury"]],
 tr:["Cairo Metro is cheap and fast","Overnight sleeper trains run Cairo to Luxor and Aswan","Nile cruises link Luxor and Aswan","Domestic flights cover long distances"]},
"Morocco":{f:"🇲🇦",cap:"Rabat",cur:"Moroccan dirham (MAD)",lang:"Arabic, Amazigh; French widely spoken",best:"Mar–May and Sep–Nov",
 cities:[["Marrakech",["Jemaa el-Fnaa square","Majorelle Garden","Bahia Palace"]],["Fes",["Fes el-Bali medina","Bou Inania Madrasa"]],["Chefchaouen",["The blue old town"]],["Casablanca",["Hassan II Mosque"]],["Merzouga",["Sahara dunes and camel treks"]]],
 hotels:[["La Mamounia","Marrakech","Luxury"],["Riads in the medinas","Marrakech and Fes","Mid-range"]],
 tr:["ONCF trains link major cities; Al Boraq is high-speed","CTM buses cover most towns","Petit taxis for short city trips","Book desert trips from Marrakech or Fes"]},
"France":{f:"🇫🇷",cap:"Paris",cur:"Euro (EUR)",lang:"French",best:"Apr–Jun and Sep–Oct",
 cities:[["Paris",["Eiffel Tower","Louvre Museum","Montmartre"]],["Nice",["Promenade des Anglais","Old Town"]],["Lyon",["Vieux Lyon","Food markets"]],["Bordeaux",["Cité du Vin","Wine country"]],["Normandy",["Mont-Saint-Michel"]]],
 hotels:[["Ritz Paris","Paris","Luxury"],["Hôtel Negresco","Nice","Luxury"]],
 tr:["TGV high-speed trains link major cities","Paris Métro and RER cover the capital","Regional TER trains reach smaller towns","Book rail tickets early for the best prices"]},
"Japan":{f:"🇯🇵",cap:"Tokyo",cur:"Yen (JPY)",lang:"Japanese",best:"Mar–May (cherry blossom) and Oct–Nov",
 cities:[["Tokyo",["Senso-ji Temple","Shibuya Crossing","Meiji Shrine"]],["Kyoto",["Fushimi Inari Shrine","Kinkaku-ji","Arashiyama bamboo grove"]],["Osaka",["Osaka Castle","Dotonbori street food"]],["Hiroshima",["Peace Memorial Park","Miyajima Island"]]],
 hotels:[["Park Hyatt Tokyo","Tokyo","Luxury"],["Hoshinoya Kyoto","Kyoto","Luxury"],["Capsule hotels and ryokan","Across Japan","Budget to mid-range"]],
 tr:["Shinkansen bullet trains link the main cities","Load a Suica or ICOCA card for metros and buses","Check regional rail passes before you travel","Trains are punctual; avoid rush hour with luggage"]},
"United Arab Emirates":{f:"🇦🇪",cap:"Abu Dhabi",cur:"Dirham (AED)",lang:"Arabic; English widely spoken",best:"Nov–Mar",
 cities:[["Dubai",["Burj Khalifa","Dubai Mall","Old Dubai souks"]],["Abu Dhabi",["Sheikh Zayed Grand Mosque","Louvre Abu Dhabi"]]],
 hotels:[["Burj Al Arab","Dubai","Luxury"],["Emirates Palace","Abu Dhabi","Luxury"]],
 tr:["Dubai Metro and tram cover the main areas","Taxis and ride-hailing are plentiful","Intercity buses link Dubai and Abu Dhabi","Summer is very hot; plan outdoor visits early or late"]}
};
const ALIAS={"uae":"United Arab Emirates","emirates":"United Arab Emirates","sa":"South Africa","rsa":"South Africa"};
const FACT={"South Africa":"South Africa has three capital cities: Pretoria, Cape Town and Bloemfontein.","Zimbabwe":"Victoria Falls is known locally as Mosi-oa-Tunya, “the smoke that thunders”.","Kenya":"More than a million wildebeest cross the Maasai Mara each year in the Great Migration.","Egypt":"The Great Pyramid of Giza was the tallest human-made structure on Earth for thousands of years.","Morocco":"The old medina of Fes is one of the largest car-free urban areas in the world.","France":"France is one of the most visited countries in the world.","Japan":"Japan is made up of more than 6,000 islands.","United Arab Emirates":"Dubai’s Burj Khalifa is the tallest building in the world."};
/* Your own photos. Put files in the images folder, then add a line like:
   "Kenya":"images/kenya.jpg",  (country banner)   "Nairobi":"images/nairobi.jpg",  (city card) */
const MY={
};
/* Top 5 places per country: [name, city, short description] */
const TOP={
"South Africa":[["Table Mountain","Cape Town","Flat-topped mountain with a cable car, hiking trails and sweeping city views."],["Kruger National Park","Kruger area","One of Africa’s best-known safari parks and home to the Big Five."],["Robben Island","Cape Town","The island prison where Nelson Mandela was held; tours leave from the V&A Waterfront."],["Apartheid Museum","Johannesburg","Powerful museum telling the story of apartheid and the struggle against it."],["Cape Point","Cape Town","Dramatic cliffs and trails at the tip of the Cape Peninsula."]],
"Zimbabwe":[["Victoria Falls","Victoria Falls","One of the world’s largest waterfalls, on the Zambezi River."],["Hwange National Park","Hwange","Zimbabwe’s largest national park, famous for its elephants."],["Matobo Hills","Bulawayo","Granite hills with rock paintings and wildlife."],["Great Zimbabwe","Masvingo","Ruins of a medieval stone city."],["Lake Kariba","Kariba","A huge lake for houseboats, fishing and sunsets."]],
"Kenya":[["Maasai Mara National Reserve","Maasai Mara","Top safari reserve and the stage of the Great Migration."],["Amboseli National Park","Amboseli","Elephant herds with Mount Kilimanjaro behind them."],["Nairobi National Park","Nairobi","A wildlife park on the edge of the capital."],["Fort Jesus","Mombasa","16th-century Portuguese fort and UNESCO World Heritage Site."],["Diani Beach","South coast","White-sand beach south of Mombasa."]],
"Egypt":[["Giza pyramid complex","Cairo","The Great Pyramid, the Sphinx and their neighbours."],["Karnak","Luxor","A vast temple complex with towering columns."],["Valley of the Kings","Luxor","Royal tombs of the pharaohs."],["Abu Simbel temples","Aswan","Giant rock temples carved for Ramesses II."],["Khan el-Khalili","Cairo","Historic bazaar for spices, lamps and souvenirs."]],
"Morocco":[["Jemaa el-Fnaa","Marrakech","The famous square that fills with food stalls and performers at night."],["Fes el-Bali","Fes","The old walled medina and a maze of lanes."],["Hassan II Mosque","Casablanca","Huge mosque on the Atlantic coast."],["Chefchaouen","Chefchaouen","The blue-washed mountain town."],["Erg Chebbi","Merzouga","Giant Sahara dunes for camel treks and desert camps."]],
"France":[["Eiffel Tower","Paris","The iron landmark and symbol of Paris."],["Louvre","Paris","The world’s most visited art museum, home to the Mona Lisa."],["Mont-Saint-Michel","Normandy","A medieval abbey on a tidal island."],["Promenade des Anglais","Nice","Seafront walk along the Mediterranean."],["Palace of Versailles","Versailles","The grand royal palace and gardens near Paris."]],
"Japan":[["Fushimi Inari Shrine","Kyoto","Thousands of red torii gates up a forested hill."],["Senso-ji","Tokyo","Tokyo’s oldest temple, in Asakusa."],["Itsukushima Shrine","Miyajima","The shrine with the famous floating gate."],["Osaka Castle","Osaka","A reconstructed castle set in a large park."],["Kinkaku-ji","Kyoto","The Golden Pavilion beside a mirror pond."]],
"United Arab Emirates":[["Burj Khalifa","Dubai","The world’s tallest building, with an observation deck."],["Sheikh Zayed Grand Mosque","Abu Dhabi","Marble mosque that can hold tens of thousands of worshippers."],["Louvre Abu Dhabi","Abu Dhabi","Art museum under a lacy silver dome."],["The Dubai Mall","Dubai","Giant mall with an aquarium and the fountain show."],["Palm Jumeirah","Dubai","Palm-shaped artificial island with beaches and resorts."]]};
/* Site photos. Put image files in the images folder, then fill these in.
   hero:    the big background photo behind the top banner on every page
   gallery: extra photos shown on the home page, as ["file","caption"] */
const SITE={
  hero:"",   // e.g. "images/hero.jpg"
  gallery:[  // e.g. ["images/beach.jpg","Beach in Durban"],
  ]
};