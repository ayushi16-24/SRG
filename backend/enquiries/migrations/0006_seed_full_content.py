from django.db import migrations


HERO_SLIDES = [
    ("Hawa Mahal, Jaipur", "Jaipur, Rajasthan", "Rajasthan", "The iconic Palace of Winds glowing in warm pink sandstone light.", "/images/dest-jaipur.jpg", "/destinations/jaipur"),
    ("Jal Mahal, Jaipur", "Man Sagar Lake, Jaipur", "Rajasthan", "Serene five-storey water palace framed by the Aravalli hills.", "/images/dest-jal-mahal.jpg", "/destinations/jaipur"),
    ("Amer Fort, Jaipur", "Amer, Rajasthan", "Rajasthan", "Hilltop Rajput grandeur approached by comfortable chauffeur-driven SUVs.", "/images/hero-travel.jpg", "/cabs/jaipur"),
    ("Lake Pichola, Udaipur", "Udaipur, Rajasthan", "Rajasthan", "Romantic marble palaces and calm sunset waters in the City of Lakes.", "/images/dest-udaipur.jpg", "/destinations/udaipur"),
    ("Jaisalmer Golden Fort", "Jaisalmer & Thar Desert", "Rajasthan", "Sonar Quila rising above golden sandstone havelis and desert dunes.", "/images/hero-jaisalmer.jpg", "/destinations/jaisalmer"),
    ("Mehrangarh Fort, Jodhpur", "Jodhpur, Rajasthan", "Rajasthan", "Mighty hilltop citadel overlooking the vibrant Blue City.", "/images/dest-jodhpur.jpg", "/destinations/jodhpur"),
    ("Pushkar Lake & Ghats", "Pushkar, Rajasthan", "Rajasthan", "Sacred stepped ghats and peaceful dawn reflections in the Aravallis.", "/images/dest-pushkar.jpg", "/destinations/pushkar"),
    ("Taj Mahal, Agra", "Agra, Uttar Pradesh", "North India", "Timeless white marble monument at sunrise along the Golden Triangle.", "/images/dest-agra.jpg", "/destinations/agra"),
    ("India Gate, New Delhi", "New Delhi, Delhi NCR", "North India", "Grand ceremonial boulevard and illuminated landmark in the capital.", "/images/hero-delhi.jpg", "/cabs/delhi"),
    ("Dal Lake, Srinagar", "Kashmir Valley, J&K", "Himalayas", "Shikaras gliding past wooden houseboats and Zabarwan peaks.", "/images/dest-kashmir.jpg", "/destinations/kashmir"),
    ("Manali & Shimla Mountains", "Himachal Pradesh", "Himalayas", "Pine-lined mountain highways and snow peaks across Solang & Shimla.", "/images/dest-himalayas.jpg", "/cabs/manali"),
    ("Kedarnath Temple", "Kedarnath, Uttarakhand", "Pilgrimage", "Sacred Himalayan shrine on the Char Dham Yatra pilgrimage circuit.", "/images/dest-kedarnath.jpg", "/cabs/char-dham"),
    ("Goa Coastal Beaches", "North & South Goa", "Coastal India", "Palm-fringed golden sands, heritage churches, and relaxed coastal drives.", "/images/dest-goa.jpg", "/destinations/goa"),
    ("Kerala Backwaters", "Alleppey, Kerala", "South India", "Traditional wooden houseboats cruising tranquil emerald palm canals.", "/images/dest-kerala.jpg", "/destinations/kerala"),
    ("Varanasi Ganga Ghats", "Varanasi, Uttar Pradesh", "Pilgrimage", "Ancient riverside ghats, wooden boats, and timeless spiritual heritage.", "/images/dest-varanasi.jpg", "/destinations/varanasi"),
    ("Ayodhya Ram Mandir", "Ayodhya, Uttar Pradesh", "Pilgrimage", "Grand sandstone temple architecture and peaceful evening darshan.", "/images/dest-ayodhya.jpg", "/destinations/ayodhya"),
    ("Golden Temple, Amritsar", "Amritsar, Punjab", "North India", "Harmandir Sahib glowing with serene reflections in the Amrit Sarovar.", "/images/dest-amritsar.jpg", "/destinations/amritsar"),
    ("Pangong Lake, Leh-Ladakh", "Leh-Ladakh", "Himalayas", "High-altitude turquoise lake framed by dramatic Himalayan passes.", "/images/dest-ladakh.jpg", "/destinations/leh-ladakh"),
    ("Meghalaya Waterfalls", "Cherrapunji, Meghalaya", "Northeast India", "Lush emerald cliffs and mist-kissed cascades in the abode of clouds.", "/images/dest-meghalaya.jpg", "/destinations/meghalaya"),
    ("Radhanagar Beach, Andaman", "Havelock Island, Andaman", "Islands", "Pristine white sands and crystal turquoise waters in the Bay of Bengal.", "/images/dest-andaman.jpg", "/destinations/andaman"),
]

SERVICES_DATA = [
    ("Local Cab Services", "local-cab-services", "cab", "Flexible half-day and full-day city sightseeing cabs with courteous local drivers.", "8hr/80km & 12hr/120km city packages\nDoorstep hotel & railway station pickups\nClean AC sedans and SUVs", "/images/fleet-sedan.jpg"),
    ("Outstation Taxi", "outstation-taxi", "cab", "Comfortable intercity highway travel across India with verified route-experienced chauffeurs.", "Transparent per-km or package quotes\nFlexible multi-day itineraries\n24x7 dispatch desk assistance", "/images/hero-travel.jpg"),
    ("One-Way Taxi", "one-way-taxi", "cab", "Point-to-point intercity drops without paying full return-trip fares on major routes.", "Pay only for one-way drop routes\nDoor-to-door pickup and drop\nInstant confirmation on call & WhatsApp", "/images/fleet-sedan.jpg"),
    ("Round Trip Taxi", "round-trip-taxi", "cab", "Dedicated car and chauffeur for your entire multi-day outstation return journey.", "Same car & driver throughout the trip\nCustom sightseeing stops en route\nFamily & senior-citizen friendly", "/images/fleet-suv.jpg"),
    ("Sightseeing Taxi", "sightseeing-taxi", "cab", "Curated monument, fort, temple, and market sightseeing tours at your own pace.", "Local route specialists\nZero parking or navigation stress\nSunrise & sunset monument scheduling", "/images/dest-jaipur.jpg"),
    ("Airport Transfers", "airport-transfers", "airport", "Punctual 24x7 airport pickups and drops with live flight tracking across major Indian hubs.", "Flight delay monitoring\nPlacard meet-and-greet option\nConfirmed driver details before landing", "/images/fleet-sedan.jpg"),
    ("Luxury Car Rental", "luxury-car-rental", "wedding", "Executive sedans and premium SUVs for VIP guests, diplomatic travel, and celebrations.", "Immaculate chauffeur-driven luxury cars\nUniformed professional chauffeurs\nCustom floral ribbon decor on request", "/images/fleet-luxury.jpg"),
    ("Corporate Travel", "corporate-travel", "corporate", "Scheduled employee transport, executive airport transfers, and conference fleet logistics.", "Dedicated account coordinator\nGST-ready corporate invoicing\nMulti-city executive cab network", "/images/fleet-luxury.jpg"),
    ("Wedding Transportation", "wedding-transportation", "wedding", "Luxury bridal cars, baraat convoys, Innova fleets, and guest Tempo Travellers.", "Coordinated airport & venue shuttles\nDecorated luxury cars & SUVs\nDedicated on-ground fleet supervisor", "/images/fleet-luxury.jpg"),
    ("Group Transportation", "group-transportation", "cab", "Spacious Tempo Travellers, Force Urbania vans, and AC Tourist Buses for large groups.", "9 to 42 seater group configurations\nIdeal for pilgrimages, family & college tours\nAmple roof & bay luggage space", "/images/fleet-traveller.jpg"),
    ("Tour Packages", "tour-packages", "tour", "Customized India holiday packages with hotel, cab, sightseeing, and full itinerary support.", "Rajasthan, Golden Triangle, Char Dham & Kashmir\nTailored for families, couples & groups\nEnd-to-end Jaipur desk support", "/images/dest-udaipur.jpg"),
]

VEHICLES_DATA = [
    ("Hatchback", "hatchback", "Hatchback", 4, "2 Medium Bags", "AC · Chauffeur Driven", "Solo travellers, couples & compact city rides", "Agile, fuel-efficient city hatchback ideal for local errands, station pickups, and budget one-way drops.", "/images/fleet-sedan.jpg", False),
    ("Sedan (Dzire / Etios)", "sedan", "Sedan", 4, "3 Suitcases", "AC · GPS · USB Charger", "Families of 2–4, airport transfers & business rides", "Comfortable AC sedan starting from ₹11/km on outstation routes with generous boot space for airport and highway travel.", "/images/fleet-sedan.jpg", True),
    ("SUV (Carens / Marazzo)", "suv", "SUV", 6, "4 Suitcases", "Dual AC · GPS · Charger", "Medium families & comfortable highway road trips", "Spacious 6-seater SUV offering elevated highway visibility, smooth suspension, and multi-day touring comfort.", "/images/fleet-suv.jpg", False),
    ("Maruti Ertiga", "maruti-ertiga", "MUV", 6, "4 Suitcases", "Dual AC · GPS · Charger", "Families of 5–6 & Rajasthan / hill trips", "India's favourite family 6-seater MUV with flexible rear luggage folding and smooth highway comfort.", "/images/fleet-suv.jpg", True),
    ("Toyota Innova", "toyota-innova", "MUV", 7, "5 Suitcases", "Dual AC · Chauffeur Driven", "Long-distance outstation & pilgrimage circuits", "Proven highway workhorse prized for rugged reliability across plains and mountain terrain.", "/images/fleet-suv.jpg", False),
    ("Innova Crysta", "innova-crysta", "Premium MUV", 7, "5 Suitcases", "Dual Climate AC · Captain Seats", "VIP families, Char Dham & Golden Triangle tours", "Plush captain-seat executive MUV with whisper-quiet cabin comfort for multi-day Rajasthan and Himalayan tours.", "/images/fleet-suv.jpg", True),
    ("Tempo Traveller", "tempo-traveller", "Tempo Traveller", 17, "12–15 Bags (Carrier + Bay)", "Pushback AC · Music · Charger", "Joint families, yatras & wedding guest shuttles", "Available in 12, 17, 20 & 25-seater pushback layouts with wide aisle, reading lamps, and carrier luggage rack.", "/images/fleet-traveller.jpg", True),
    ("Force Urbania", "force-urbania", "Luxury Van", 17, "15+ Bags", "Individual AC Vents · Recliner Seats", "Premium group tours, corporate offsites & NRIs", "Next-gen European-styled luxury touring van with panoramic windows, ergonomic recliners, and superior suspension.", "/images/fleet-traveller.jpg", True),
    ("Luxury Cars", "luxury-cars", "Luxury", 4, "3–4 Suitcases", "Multi-Zone Climate · Chauffeur", "Weddings, baraat, VIP delegates & corporate CXOs", "Flagship executive sedans and luxury SUVs delivered spotless with uniformed chauffeurs for special occasions.", "/images/fleet-luxury.jpg", True),
    ("Tourist Buses", "tourist-buses", "Coach Bus", 42, "Full Under-Floor Bay", "Full Coach AC · PA System", "Large wedding groups, conferences & school/pilgrim tours", "27 to 42 seater luxury AC coaches with reclining pushback seating and spacious under-floor baggage bays.", "/images/fleet-bus.jpg", True),
]

EXTRA_DESTINATIONS = [
    ("kerala", "Kerala", "Kerala", "West & South", "Tranquil Alleppey backwaters, Munnar tea hills, and Kovalam beaches.", "Alleppey Backwater Houseboat\nMunnar Tea Plantations\nFort Kochi Heritage\nThekkady Wildlife", "October to March", "/images/dest-kerala.jpg", True),
    ("leh-ladakh", "Leh-Ladakh", "Ladakh", "Himalayas & Hills", "High-altitude monasteries, Pangong Tso, and Nubra Valley mountain passes.", "Pangong Lake\nNubra Valley & Khardung La\nShanti Stupa & Leh Palace\nMagnetic Hill", "May to September", "/images/dest-ladakh.jpg", True),
    ("meghalaya", "Meghalaya", "Meghalaya", "West & South", "Living root bridges, Cherrapunji waterfalls, and crystal-clear Dawki river.", "Nohkalikai Falls\nDouble Decker Root Bridge\nDawki Umngot River\nShillong & Mawlynnong", "October to May", "/images/dest-meghalaya.jpg", False),
    ("andaman", "Andaman Islands", "Andaman & Nicobar", "West & South", "Turquoise lagoons, Radhanagar Beach, and historic Cellular Jail.", "Radhanagar Beach Havelock\nCellular Jail Light Show\nElephant Beach Snorkelling\nNeil Island Coral Reefs", "November to April", "/images/dest-andaman.jpg", False),
    ("shimla", "Shimla", "Himachal Pradesh", "Himalayas & Hills", "Colonial ridge charm, Jakhoo Temple, and scenic Kufri mountain views.", "The Ridge & Mall Road\nKufri Snow Point\nJakhoo Temple\nChrist Church", "March to June & Dec–Jan", "/images/dest-himalayas.jpg", False),
]

DESTINATION_IMAGE_MAP = {
    "rajasthan": ("/images/dest-jaipur.jpg", "Rajasthan", "Royal forts, desert dunes, and heritage palaces across Jaipur, Udaipur, Jodhpur & Jaisalmer.", True),
    "jaipur": ("/images/dest-jaipur.jpg", "Rajasthan", "The Pink City — Hawa Mahal, Amer Fort, Jal Mahal, City Palace, and vibrant bazaars.", True),
    "udaipur": ("/images/dest-udaipur.jpg", "Rajasthan", "City of Lakes featuring Lake Pichola, Jag Mandir, City Palace, and Aravalli views.", True),
    "jodhpur": ("/images/dest-jodhpur.jpg", "Rajasthan", "The Blue City crowned by majestic Mehrangarh Fort and Umaid Bhawan Palace.", True),
    "jaisalmer": ("/images/hero-jaisalmer.jpg", "Rajasthan", "Golden City of Sonar Quila fort, Patwon Ki Haveli, and Sam Sand Dunes desert camps.", True),
    "pushkar": ("/images/dest-pushkar.jpg", "Rajasthan", "Sacred Pushkar Lake ghats, Brahma Temple, and serene Aravalli foothills.", False),
    "mount-abu": ("/images/dest-udaipur.jpg", "Rajasthan", "Rajasthan's cool hill station home to Dilwara Jain Temples and Nakki Lake.", False),
    "ajmer": ("/images/dest-pushkar.jpg", "Rajasthan", "Historic pilgrimage city famed for Ajmer Sharif Dargah and Ana Sagar Lake.", False),
    "bikaner": ("/images/dest-jodhpur.jpg", "Rajasthan", "Desert heritage city known for Junagarh Fort, Karni Mata Temple, and camel breeding farm.", False),
    "kota": ("/images/dest-jaipur.jpg", "Rajasthan", "Chambal riverfront heritage, Seven Wonders Park, and Garadia Mahadev viewpoint.", False),
    "khatu-shyam": ("/images/dest-pushkar.jpg", "Rajasthan", "Revered pilgrimage shrine in Sikar district, easily paired with Salasar Balaji.", False),
    "delhi": ("/images/hero-delhi.jpg", "North & Heritage", "India's capital blending India Gate, Qutub Minar, Humayun's Tomb, and IGI Airport hub.", True),
    "agra": ("/images/dest-agra.jpg", "North & Heritage", "Home to the Taj Mahal, Agra Fort, Mehtab Bagh, and nearby Fatehpur Sikri.", True),
    "uttar-pradesh": ("/images/dest-agra.jpg", "North & Heritage", "Agra's Taj Mahal, spiritual Varanasi ghats, Ayodhya Ram Mandir, and Mathura-Vrindavan.", True),
    "varanasi": ("/images/dest-varanasi.jpg", "North & Heritage", "Sacred Ganga ghats, dawn boat rides, Kashi Vishwanath, and Sarnath.", True),
    "ayodhya": ("/images/dest-ayodhya.jpg", "North & Heritage", "Sacred birthplace city featuring the grand Ram Mandir complex and Saryu ghats.", False),
    "lucknow": ("/images/dest-agra.jpg", "North & Heritage", "City of Nawabs famed for Bara Imambara, Rumi Darwaza, and Awadhi cuisine.", False),
    "dehradun": ("/images/dest-himalayas.jpg", "Himalayas & Hills", "Gateway to Mussoorie and Garhwal Himalayas with Jolly Grant Airport transfers.", False),
    "uttarakhand": ("/images/dest-kedarnath.jpg", "Himalayas & Hills", "Devbhoomi of Char Dham shrines, Rishikesh, Haridwar, Nainital, and Mussoorie.", True),
    "haridwar": ("/images/dest-varanasi.jpg", "Himalayas & Hills", "Sacred Har Ki Pauri Ganga Aarti and starting gateway for Char Dham Yatra.", False),
    "rishikesh": ("/images/dest-himalayas.jpg", "Himalayas & Hills", "Yoga capital on the Ganga with Lakshman Jhula, Triveni Ghat, and adventure camps.", False),
    "char-dham": ("/images/dest-kedarnath.jpg", "Himalayas & Hills", "Sacred Himalayan circuit covering Yamunotri, Gangotri, Kedarnath & Badrinath.", True),
    "kedarnath": ("/images/dest-kedarnath.jpg", "Himalayas & Hills", "High Himalayan Jyotirlinga shrine surrounded by snow-covered peaks.", True),
    "badrinath": ("/images/hero-sunset.jpg", "Himalayas & Hills", "Sacred Vaishnavite Dham set against the towering Neelkanth peak.", False),
    "manali": ("/images/dest-himalayas.jpg", "Himalayas & Hills", "Snow-capped Solang Valley, Atal Tunnel, Old Manali, and scenic Beas river drives.", True),
    "himachal": ("/images/hero-sunset.jpg", "Himalayas & Hills", "Shimla, Manali, Dharamshala, Dalhousie, and Kullu mountain holiday circuits.", True),
    "kashmir": ("/images/dest-kashmir.jpg", "Himalayas & Hills", "Paradise on Earth — Srinagar Dal Lake shikaras, Gulmarg, Pahalgam & Sonamarg.", True),
    "tulip-garden": ("/images/dest-kashmir.jpg", "Himalayas & Hills", "Asia's largest Indira Gandhi Memorial Tulip Garden overlooking Dal Lake.", False),
    "goa": ("/images/dest-goa.jpg", "West & South", "Sun-kissed beaches, Portuguese heritage churches, and Dudhsagar waterfalls.", True),
    "gujarat": ("/images/dest-pushkar.jpg", "West & South", "Dwarkadhish Temple, Somnath, Rann of Kutch, Gir National Park & Ahmedabad.", True),
    "dwarka": ("/images/dest-pushkar.jpg", "West & South", "Ancient coastal kingdom and sacred Char Dham pilgrimage city of Dwarkadhish.", False),
    "ahmedabad": ("/images/dest-jaipur.jpg", "West & South", "Sabarmati Riverfront, Adalaj Stepwell, and Statue of Unity gateway.", False),
    "amritsar": ("/images/dest-amritsar.jpg", "North & Heritage", "Golden Temple (Harmandir Sahib), Jallianwala Bagh, and Wagah Border.", False),
    "chandigarh": ("/images/hero-delhi.jpg", "North & Heritage", "Planned city gateway to Shimla, Manali, and Himachal hill stations.", False),
    "haryana": ("/images/hero-delhi.jpg", "North & Heritage", "Gurugram corporate hub, Kurukshetra heritage, and Delhi NCR highway links.", False),
    "madhya-pradesh": ("/images/dest-jodhpur.jpg", "North & Heritage", "Heart of India — Ujjain Mahakaleshwar, Indore, Bhopal & Khajuraho.", False),
    "indore": ("/images/dest-udaipur.jpg", "North & Heritage", "Cleanest city & gateway to Ujjain Mahakal and Omkareshwar Jyotirlinga.", False),
    "mumbai": ("/images/dest-goa.jpg", "West & South", "Gateway of India, Marine Drive, and business airport transfers.", False),
    "bengaluru": ("/images/dest-kerala.jpg", "West & South", "Garden City & Kempegowda Airport transfers to Mysuru and Coorg.", False),
    "hyderabad": ("/images/dest-jodhpur.jpg", "West & South", "City of Pearls, Charminar, Ramoji Film City, and RGIA Airport pickups.", False),
}

PACKAGES_DATA = [
    {
        "slug": "royal-rajasthan-family-tour-8-days",
        "title": "8 Days Royal Rajasthan Family Tour",
        "category": "Rajasthan",
        "dest_slug": "rajasthan",
        "duration": "7 Nights / 8 Days",
        "starting_price": "Price on Request",
        "places_covered": "Jaipur → Udaipur → Mount Abu → Jodhpur",
        "summary": "Private family tour across Pink City forts, Lake Pichola, cool Aravalli hills of Mount Abu, and Blue City Mehrangarh.",
        "overview": "Designed for families seeking a relaxed, memorable exploration of Rajasthan's palaces, lakes, and hilltop fortresses in a private chauffeur-driven AC vehicle with curated hotel options.",
        "highlights": "Private AC vehicle & experienced Rajasthan chauffeur\nAmer Fort, Hawa Mahal & City Palace Jaipur\nLake Pichola sunset boat view in Udaipur\nDilwara Temples & Nakki Lake in Mount Abu\nMehrangarh Fort & Jaswant Thada in Jodhpur",
        "itinerary": (
            "Day 1: Arrival in Jaipur & Pink City Evening | Airport/station pickup, hotel check-in, and evening visit to Birla Mandir or Albert Hall.\n"
            "Day 2: Jaipur Forts & Royal Heritage | Morning visit to Amer Fort, Jal Mahal photo stop, Hawa Mahal, City Palace, and Jantar Mantar.\n"
            "Day 3: Jaipur to Udaipur Scenic Drive | Drive via Kishangarh/Chittorgarh to the City of Lakes and check into hotel.\n"
            "Day 4: Udaipur Lakes & Palaces | Full-day sightseeing of City Palace, Jagdish Temple, Saheliyon Ki Bari, and Fateh Sagar Lake.\n"
            "Day 5: Udaipur to Mount Abu | Transfer to Rajasthan's serene hill station; evening sunset at Nakki Lake & Sunset Point.\n"
            "Day 6: Mount Abu to Jodhpur via Ranakpur | Morning visit to Dilwara Jain Temples, then drive to Jodhpur stopping at Ranakpur.\n"
            "Day 7: Jodhpur Blue City Exploration | Guided sightseeing of Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Museum, and Clock Tower.\n"
            "Day 8: Departure Drop | Transfer to Jodhpur Airport/Railway Station or return drop to Jaipur as per your schedule."
        ),
        "inclusions": "Private AC cab (Sedan / Ertiga / Innova Crysta) for entire tour\nHotel accommodation with daily breakfast (customizable category)\nAll sightseeing transfers as per itinerary\nDriver allowance, fuel & 24x7 Jaipur travel desk support",
        "exclusions": "Monument entry fees, camera charges & guide tips\nLunches, dinners & personal expenses\nFlight / train tickets and optional boat rides",
        "important_info": "Itinerary can be customized to start from Delhi, Jaipur, or Udaipur.\nFinal package price depends on travel season, hotel star category, and group size.",
        "image_path": "/images/dest-jaipur.jpg",
        "is_featured": True,
    },
    {
        "slug": "rajasthan-heritage-culture-tour-10-days",
        "title": "Rajasthan Heritage & Desert Culture Tour",
        "category": "Rajasthan",
        "dest_slug": "jaisalmer",
        "duration": "9 Nights / 10 Days",
        "starting_price": "Price on Request",
        "places_covered": "Jaipur → Chittorgarh → Udaipur → Jodhpur → Jaisalmer",
        "summary": "Grand circuit linking royal palaces, Mewar fortresses, Blue City lanes, and golden Thar Desert camps.",
        "overview": "Experience Rajasthan's full royal spectrum from Jaipur's Pink City to Jaisalmer's living Golden Fort and evening desert cultural program at Sam Sand Dunes.",
        "highlights": "Chittorgarh Fort heritage stop\nUdaipur Lake Pichola & City Palace\nJodhpur Mehrangarh Fort\nJaisalmer Sonar Quila & Sam Sand Dunes camp",
        "itinerary": (
            "Day 1: Jaipur Arrival | Pickup and evening bazaar walk.\n"
            "Day 2: Jaipur Full-Day Sightseeing | Amer Fort, Hawa Mahal, City Palace & Jantar Mantar.\n"
            "Day 3: Jaipur to Udaipur via Chittorgarh | Explore UNESCO Chittorgarh Fort en route to Udaipur.\n"
            "Day 4: Udaipur Sightseeing | City Palace, Lake Pichola, Saheliyon Ki Bari.\n"
            "Day 5: Udaipur to Jodhpur via Ranakpur | Scenic Aravalli drive with Ranakpur Jain Temple stop.\n"
            "Day 6: Jodhpur Fort & Palaces | Mehrangarh Fort, Jaswant Thada & Mandore Gardens.\n"
            "Day 7: Jodhpur to Jaisalmer | Drive into the Thar Desert heartland.\n"
            "Day 8: Jaisalmer Fort & Sam Sand Dunes | Patwon Ki Haveli, Gadisar Lake & sunset camel safari + folk cultural evening.\n"
            "Day 9: Jaisalmer to Jaipur / Jodhpur | Return scenic drive or drop.\n"
            "Day 10: Departure | Airport or railway station drop."
        ),
        "inclusions": "Private AC chauffeur-driven vehicle\nHotel & desert camp stay with breakfast\nDesert camp dinner & cultural folk show\nAll highway transfers & sightseeing",
        "exclusions": "Monument & safari tickets\nPersonal meals & airfare\nAnything not mentioned in inclusions",
        "important_info": "Available as private tour year-round; October–March offers best desert weather.",
        "image_path": "/images/hero-jaisalmer.jpg",
        "is_featured": True,
    },
    {
        "slug": "golden-triangle-delhi-agra-jaipur",
        "title": "Golden Triangle Classic Tour",
        "category": "Golden Triangle",
        "dest_slug": "agra",
        "duration": "5 Nights / 6 Days",
        "starting_price": "Price on Request",
        "places_covered": "Delhi → Agra → Fatehpur Sikri → Jaipur → Delhi",
        "summary": "India's most celebrated heritage triangle connecting Old & New Delhi, sunrise Taj Mahal, and Jaipur's royal forts.",
        "overview": "Travel effortlessly between India's three iconic heritage capitals over smooth expressways in a clean, air-conditioned private cab with flexible sunrise and monument timings.",
        "highlights": "Delhi Qutub Minar, India Gate & Red Fort\nSunrise Taj Mahal & Agra Fort\nFatehpur Sikri & Abhaneri Chand Baori en route\nJaipur Amer Fort, Hawa Mahal & City Palace",
        "itinerary": (
            "Day 1: Delhi Arrival & New Delhi Tour | IGI Airport pickup, India Gate, Rashtrapati Bhavan drive-past & Qutub Minar.\n"
            "Day 2: Old Delhi & Drive to Agra | Red Fort / Jama Masjid morning visit, then Yamuna Expressway drive to Agra & Mehtab Bagh sunset.\n"
            "Day 3: Sunrise Taj Mahal & Agra Fort | Dawn Taj Mahal visit, breakfast, Agra Fort, and evening leisure.\n"
            "Day 4: Agra to Jaipur via Fatehpur Sikri | Explore Akbar's red sandstone capital Fatehpur Sikri & Abhaneri stepwell en route.\n"
            "Day 5: Jaipur Pink City Sightseeing | Amer Fort, Jal Mahal, Hawa Mahal, City Palace & Jantar Mantar.\n"
            "Day 6: Jaipur to Delhi Departure | Morning shopping or direct expressway transfer to Delhi Airport."
        ),
        "inclusions": "Private AC car for 6 days with experienced English/Hindi speaking driver\nHotel stays with breakfast (on package selection)\nAll parking, state permits & toll options confirmed upfront",
        "exclusions": "Monument entry fees & Taj Mahal battery bus\nMeals other than breakfast\nPersonal expenses & tips",
        "important_info": "Taj Mahal remains closed on Fridays; itinerary adjusts automatically if Day 3 falls on Friday.",
        "image_path": "/images/dest-agra.jpg",
        "is_featured": True,
    },
    {
        "slug": "char-dham-yatra-package-ex-delhi",
        "title": "Char Dham Yatra Package Ex Delhi",
        "category": "Char Dham Yatra",
        "dest_slug": "char-dham",
        "duration": "11 Nights / 12 Days",
        "starting_price": "₹29,999 /- PP",
        "places_covered": "Delhi → Haridwar → Yamunotri → Gangotri → Kedarnath → Badrinath → Delhi",
        "summary": "Complete sacred Himalayan pilgrimage to all four Dhams with mountain-experienced drivers, hotels, and meals.",
        "overview": "Embark on the revered Char Dham Yatra across Uttarakhand's sacred shrines — Yamunotri, Gangotri, Kedarnath, and Badrinath — with safe mountain transfers, clean stays, and full yatra registration guidance.",
        "highlights": "All 4 sacred Dhams: Yamunotri, Gangotri, Kedarnath & Badrinath\nHaridwar Ganga Aarti & Rishikesh stopover\nHotel accommodation & pure vegetarian meals\nHill-trained Innova Crysta / Ertiga / Tempo Traveller",
        "itinerary": (
            "Day 1: Delhi to Haridwar | Pickup from Delhi and drive to Haridwar; attend evening Ganga Aarti at Har Ki Pauri.\n"
            "Day 2: Haridwar to Barkot | Scenic Himalayan drive via Mussoorie and Kempty Falls.\n"
            "Day 3: Yamunotri Darshan | Drive to Janki Chatti, trek/pony to Yamunotri Temple, darshan and return to Barkot.\n"
            "Day 4: Barkot to Uttarkashi | Drive along the Bhagirathi valley; visit Vishwanath Temple.\n"
            "Day 5: Gangotri Darshan | Early morning drive via Harsil to Gangotri Temple for holy dip and darshan; return to Uttarkashi.\n"
            "Day 6: Uttarkashi to Guptkashi | Long scenic mountain transfer via Tehri Dam & Rudraprayag.\n"
            "Day 7: Sonprayag to Kedarnath | Drive to Sonprayag/Gaurikund and trek or fly to Kedarnath Ji for evening aarti.\n"
            "Day 8: Kedarnath to Guptkashi | Morning temple darshan and return descent to Guptkashi.\n"
            "Day 9: Guptkashi to Badrinath | Drive via Joshimath to Badrinath Ji; evening darshan & Tapt Kund.\n"
            "Day 10: Badrinath & Mana Village to Rudraprayag | Visit Mana (last Indian village), then drive down to Rudraprayag.\n"
            "Day 11: Rudraprayag to Haridwar via Rishikesh | Stop at Devprayag Sangam and Rishikesh Ram Jhula.\n"
            "Day 12: Haridwar to Delhi Drop | Return transfer to Delhi Airport/Railway Station."
        ),
        "inclusions": "Hotel accommodation (double/triple sharing)\nDaily breakfast & dinner (pure vegetarian)\nPrivate mountain transfer & sightseeing vehicle\nMinimum 4 person tariff basis",
        "exclusions": "Kedarnath helicopter / pony / doli / palki charges\nLunches, VIP darshan slips & personal expenses\nExtra nights due to weather or road delays",
        "important_info": "Char Dham Yatra e-Pass registration is mandatory for all pilgrims (our team assists with links).\nPack warm woollens, raincoats, and comfortable trekking shoes.",
        "image_path": "/images/dest-kedarnath.jpg",
        "is_featured": True,
    },
    {
        "slug": "char-dham-yatra-from-haridwar",
        "title": "Char Dham Yatra Package From Haridwar",
        "category": "Char Dham Yatra",
        "dest_slug": "kedarnath",
        "duration": "9 Nights / 10 Days",
        "starting_price": "₹24,999 /- PP",
        "places_covered": "Haridwar → Yamunotri → Gangotri → Kedarnath → Badrinath → Haridwar",
        "summary": "Direct Haridwar-to-Haridwar 10-day pilgrimage covering Yamunotri, Gangotri, Kedarnath & Badrinath.",
        "overview": "Ideal for families arriving at Haridwar Railway Station or Dehradun Airport, saving two transit days while covering all four sacred Himalayan shrines comfortably.",
        "highlights": "Pickup & drop at Haridwar / Dehradun Airport\nPure vegetarian breakfast & dinner included\nExperienced Garhwal mountain drivers\nMana Village & Devprayag Sangam sightseeing",
        "itinerary": (
            "Day 1: Haridwar to Barkot | Morning pickup and drive via Mussoorie to Barkot.\n"
            "Day 2: Yamunotri Darshan | Janki Chatti trek to Yamunotri Temple and return.\n"
            "Day 3: Barkot to Uttarkashi | Scenic valley drive and evening temple visit.\n"
            "Day 4: Gangotri Excursion | Holy Gangotri Darshan via Harsil valley.\n"
            "Day 5: Uttarkashi to Guptkashi | Transfer towards Mandakini valley.\n"
            "Day 6: Kedarnath Ji Darshan | Sonprayag transfer and ascent to Kedarnath.\n"
            "Day 7: Return to Guptkashi | Morning darshan and descent.\n"
            "Day 8: Guptkashi to Badrinath | Drive via Joshimath to Badrinath Dham.\n"
            "Day 9: Badrinath to Rudraprayag / Rishikesh | Morning Mana Village tour and return drive.\n"
            "Day 10: Drop at Haridwar | Final transfer to railway station or Dehradun Airport."
        ),
        "inclusions": "9 nights hotel stays along yatra route\nBreakfast & dinner at hotels\nAll hill transfers in dedicated AC/Non-AC hill vehicle\nMinimum 4 person tariff basis",
        "exclusions": "Helicopter, pony, palki & personal porters\nLunches and entry tickets\nNatural calamity / landslide delay costs",
        "important_info": "AC in vehicles is switched off on steep mountain climbs for passenger safety and engine performance.",
        "image_path": "/images/hero-sunset.jpg",
        "is_featured": False,
    },
    {
        "slug": "badrinath-kedarnath-do-dham-yatra",
        "title": "Badrinath Kedarnath Do Dham Yatra",
        "category": "Uttarakhand",
        "dest_slug": "badrinath",
        "duration": "5 Nights / 6 Days",
        "starting_price": "₹19,999 /- PP",
        "places_covered": "Haridwar → Guptkashi → Kedarnath → Badrinath → Haridwar",
        "summary": "Compact 6-day Do Dham pilgrimage from Haridwar to Kedarnath Jyotirlinga and Badrinath Dham.",
        "overview": "Perfect for working professionals and families seeking a focused 6-day spiritual journey to Lord Shiva's Kedarnath and Lord Vishnu's Badrinath shrines.",
        "highlights": "Haridwar / Rishikesh pickup & drop\nKedarnath & Badrinath darshan\nDevprayag & Rudraprayag Panch Prayag views\nHotel stays with breakfast & dinner",
        "itinerary": (
            "Day 1: Haridwar to Guptkashi | Morning drive past Devprayag & Rudraprayag.\n"
            "Day 2: Sonprayag to Kedarnath | Ascent to Kedarnath Temple for evening aarti.\n"
            "Day 3: Kedarnath to Guptkashi | Morning darshan and descent.\n"
            "Day 4: Guptkashi to Badrinath | Scenic drive via Chopta/Joshimath.\n"
            "Day 5: Badrinath to Rudraprayag | Morning darshan, Mana Village & drive down.\n"
            "Day 6: Rudraprayag to Haridwar | Drop at Haridwar / Dehradun Airport."
        ),
        "inclusions": "5 nights hotel stay\nBreakfast & dinner\nPrivate hill cab transfers\nMinimum 4 person tariff basis",
        "exclusions": "Helipad tickets, pony/doli & lunches\nPersonal expenses",
        "important_info": "Also available as an 8-day Ex Delhi package on request.",
        "image_path": "/images/dest-kedarnath.jpg",
        "is_featured": False,
    },
    {
        "slug": "himachal-shimla-manali-snow-retreat",
        "title": "Shimla & Manali Himalayan Family Retreat",
        "category": "Himachal",
        "dest_slug": "manali",
        "duration": "5 Nights / 6 Days",
        "starting_price": "Price on Request",
        "places_covered": "Delhi / Chandigarh → Shimla → Kufri → Kullu → Manali → Solang Valley",
        "summary": "Scenic cedar forests, Shimla Mall Road, Atal Tunnel, Solang Valley snow adventure, and Hadimba Temple.",
        "overview": "Explore Himachal's twin mountain favourites with comfortable mountain-ready cabs starting from Delhi or Chandigarh Airport.",
        "highlights": "Shimla Ridge, Christ Church & Kufri\nKullu Valley & River Rafting point\nHadimba Devi Temple & Old Manali\nSolang Valley & Atal Tunnel excursion",
        "itinerary": (
            "Day 1: Delhi / Chandigarh to Shimla | Pickup and scenic pine-hill drive to Shimla.\n"
            "Day 2: Shimla & Kufri Sightseeing | Kufri snow/viewpoint, Jakhoo Temple & evening Mall Road walk.\n"
            "Day 3: Shimla to Manali via Kullu | Scenic drive along Pandoh Dam & Beas River.\n"
            "Day 4: Manali Local Tour | Hadimba Temple, Vashisht Hot Springs, Tibetan Monastery & Club House.\n"
            "Day 5: Solang Valley & Atal Tunnel | Full-day snow & mountain pass excursion.\n"
            "Day 6: Return Drop | Drive back to Chandigarh or Delhi."
        ),
        "inclusions": "Private hill cab & driver\nHotel stays with breakfast & dinner\nAll sightseeing & transfers",
        "exclusions": "Rohtang Pass permit (if open & opted)\nAdventure sports & heater charges",
        "important_info": "Snowfall & Atal Tunnel/Sissu access depend on seasonal weather advisories.",
        "image_path": "/images/dest-himalayas.jpg",
        "is_featured": True,
    },
    {
        "slug": "kashmir-valley-honeymoon-family-tour",
        "title": "Kashmir Valley & Dal Lake Paradise Tour",
        "category": "Kashmir",
        "dest_slug": "kashmir",
        "duration": "5 Nights / 6 Days",
        "starting_price": "Price on Request",
        "places_covered": "Srinagar → Dal Lake → Gulmarg → Pahalgam → Sonamarg",
        "summary": "Houseboat evening on Dal Lake, Mughal Gardens, Gulmarg Gondola meadows, and Lidder River valleys.",
        "overview": "Ideal for honeymooners and families looking for unhurried Kashmir hospitality, Dal Lake shikara rides, and private sightseeing transfers from Srinagar Airport.",
        "highlights": "1-night authentic Dal Lake Houseboat stay\nShikara sunset cruise & Mughal Gardens\nGulmarg alpine meadows & Gondola access\nPahalgam Betaab Valley & Aru Valley",
        "itinerary": (
            "Day 1: Srinagar Airport Pickup & Dal Lake | Shikara ride and traditional houseboat check-in.\n"
            "Day 2: Srinagar Mughal Gardens & Sonamarg Day Trip | Nishat Bagh, Shalimar Bagh or Thajiwas Glacier trip.\n"
            "Day 3: Srinagar to Gulmarg | Day excursion or overnight stay in the Meadow of Flowers.\n"
            "Day 4: Srinagar to Pahalgam | Drive past Pampore saffron fields to Pahalgam valley.\n"
            "Day 5: Pahalgam Valleys & Return to Srinagar | Explore Betaab Valley & local markets.\n"
            "Day 6: Srinagar Airport Drop | Punctual airport transfer for return flight."
        ),
        "inclusions": "Srinagar airport transfers & intercity cab\nHotel + Houseboat stays with breakfast & dinner\n1-hour Dal Lake Shikara ride",
        "exclusions": "Gondola cable car tickets & Pahalgam local union cabs\nAirfare & lunches",
        "important_info": "Local union vehicles are mandatory inside Pahalgam ABC valleys & Sonamarg zero point per local rules.",
        "image_path": "/images/dest-kashmir.jpg",
        "is_featured": True,
    },
    {
        "slug": "goa-beach-heritage-holiday",
        "title": "Goa Beaches & Heritage Escape",
        "category": "Goa",
        "dest_slug": "goa",
        "duration": "3 Nights / 4 Days",
        "starting_price": "Price on Request",
        "places_covered": "Mopa / Dabolim Airport → North Goa → Old Goa Churches → South Goa",
        "summary": "Relaxed coastal break covering North Goa forts, golden beaches, Old Goa heritage, and serene South Goa sands.",
        "overview": "Enjoy seamless airport transfers from GOX or GOI and private full-day AC cabs across North and South Goa without haggling with local taxis.",
        "highlights": "GOX / GOI Airport pickup & drop\nFort Aguada, Calangute, Baga & Anjuna\nBasilica of Bom Jesus & Panjim Latin Quarter\nColva & Palolem beach sunset",
        "itinerary": (
            "Day 1: Goa Airport Arrival | Meet your driver and transfer to North/South Goa beach resort.\n"
            "Day 2: North Goa Tour | Fort Aguada, Sinquerim, Calangute, Baga, Anjuna & Chapora Fort sunset.\n"
            "Day 3: Old Goa & South Goa Tour | Basilica of Bom Jesus, Se Cathedral, Mangueshi Temple & Colva Beach.\n"
            "Day 4: Airport Departure | Drop at Mopa or Dabolim Airport."
        ),
        "inclusions": "Private AC cab for airport & 2 full-day sightseeing tours\nBeach resort stay with breakfast (if package selected)",
        "exclusions": "Water sports, Dudhsagar jeep fees & meals",
        "important_info": "Customizable for honeymooners, friends' groups (Ertiga / Urbania), and 4-to-7 day stays.",
        "image_path": "/images/dest-goa.jpg",
        "is_featured": False,
    },
    {
        "slug": "varanasi-ayodhya-prayagraj-spiritual-tour",
        "title": "Varanasi, Prayagraj & Ayodhya Spiritual Tour",
        "category": "Spiritual Tours",
        "dest_slug": "varanasi",
        "duration": "4 Nights / 5 Days",
        "starting_price": "Price on Request",
        "places_covered": "Varanasi → Sarnath → Prayagraj Sangam → Ayodhya Ram Mandir",
        "summary": "Deeply peaceful spiritual circuit linking Kashi Vishwanath, Ganga Aarti, Triveni Sangam, and Ayodhya Dham.",
        "overview": "Thoughtfully paced for families and senior citizens with comfortable Innova Crysta or sedan transfers between Varanasi, Prayagraj, and Ayodhya.",
        "highlights": "Dawn Ganga boat ride & evening Dashashwamedh Aarti\nKashi Vishwanath Corridor & Sarnath\nPrayagraj Triveni Sangam\nAyodhya Ram Mandir, Hanuman Garhi & Saryu Aarti",
        "itinerary": (
            "Day 1: Varanasi Arrival & Evening Ganga Aarti | Airport/station pickup and Dashashwamedh Ghat aarti.\n"
            "Day 2: Kashi Darshan & Sarnath | Dawn boat ride, Kashi Vishwanath darshan, and afternoon Sarnath.\n"
            "Day 3: Varanasi to Ayodhya via Prayagraj | Triveni Sangam holy bath and onward drive to Ayodhya.\n"
            "Day 4: Ayodhya Ram Mandir Darshan | Ram Janmabhoomi Temple, Hanuman Garhi, Kanak Bhawan & Saryu Ghat.\n"
            "Day 5: Departure | Drop at Ayodhya / Lucknow / Varanasi airport or station."
        ),
        "inclusions": "Private AC vehicle for entire spiritual circuit\nHotel stays with breakfast\nExperienced regional chauffeur",
        "exclusions": "Boat charges, temple VIP slips & personal expenses",
        "important_info": "Special senior-citizen assistance and flexible walking pace arranged on request.",
        "image_path": "/images/dest-ayodhya.jpg",
        "is_featured": True,
    },
    {
        "slug": "delhi-agra-mathura-vrindavan-family-tour",
        "title": "Delhi, Mathura & Vrindavan Family Holiday",
        "category": "Delhi",
        "dest_slug": "delhi",
        "duration": "3 Nights / 4 Days",
        "starting_price": "Price on Request",
        "places_covered": "New Delhi → Akshardham → Mathura → Vrindavan → Agra",
        "summary": "Short family getaway blending Delhi landmarks, Krishna Janmabhoomi, Banke Bihari, and Taj Mahal.",
        "overview": "A smooth Yamuna Expressway family road trip ideal for weekends and long holidays from Delhi NCR or Jaipur.",
        "highlights": "India Gate, Qutub Minar & Lotus Temple\nAkshardham & Prem Mandir evening illumination\nMathura Janmabhoomi & Vrindavan temples\nTaj Mahal & Agra Fort",
        "itinerary": (
            "Day 1: Delhi Sightseeing | India Gate, Qutub Minar, Lotus Temple & Akshardham.\n"
            "Day 2: Delhi to Mathura & Vrindavan | Krishna Janmabhoomi, Banke Bihari & Prem Mandir evening light show.\n"
            "Day 3: Agra Taj Mahal Tour | Sunrise Taj Mahal, Agra Fort & local marble craft market.\n"
            "Day 4: Return Drop | Expressway transfer back to Delhi Airport / Railway Station."
        ),
        "inclusions": "Private AC cab\nAll Yamuna Expressway transfers & sightseeing",
        "exclusions": "Monument & museum tickets\nMeals & personal expenses",
        "important_info": "Available for immediate weekend departures with Sedan, Ertiga, Innova Crysta & Tempo Traveller.",
        "image_path": "/images/hero-delhi.jpg",
        "is_featured": False,
    },
    {
        "slug": "udaipur-mount-abu-honeymoon-package",
        "title": "Udaipur & Mount Abu Romantic Honeymoon Package",
        "category": "Honeymoon Packages",
        "dest_slug": "udaipur",
        "duration": "4 Nights / 5 Days",
        "starting_price": "Price on Request",
        "places_covered": "Udaipur → Lake Pichola → Sajjangarh → Mount Abu",
        "summary": "Candlelight lake views, royal heritage hotels, Monsoon Palace sunsets, and misty Aravalli hills.",
        "overview": "Tailored for couples wanting privacy, scenic lakefront stays, and unhurried chauffeur-driven exploration across Udaipur and Mount Abu.",
        "highlights": "Private sedan for couples\nLake Pichola sunset & Sajjangarh Monsoon Palace\nRomantic lakeside stays (heritage/boutique)\nNakki Lake & Honeymoon Point in Mount Abu",
        "itinerary": (
            "Day 1: Udaipur Arrival | Airport pickup and sunset stroll around Fateh Sagar Lake.\n"
            "Day 2: Royal Udaipur | City Palace, Jagdish Temple, Lake Pichola boat ride & Bagore Ki Haveli.\n"
            "Day 3: Udaipur to Mount Abu | Scenic Aravalli drive and Nakki Lake evening.\n"
            "Day 4: Mount Abu Exploration | Dilwara Temples, Guru Shikhar & Sunset Point.\n"
            "Day 5: Return to Udaipur Drop | Transfer to Udaipur Airport or railway station."
        ),
        "inclusions": "Private AC Sedan throughout\nBoutique / Heritage hotel options with breakfast\n24x7 concierge support",
        "exclusions": "Flights, boat tickets & monument entry fees",
        "important_info": "Complimentary trip customization for anniversaries and honeymoons.",
        "image_path": "/images/dest-udaipur.jpg",
        "is_featured": False,
    },
    {
        "slug": "kerala-backwaters-munnar-family-holiday",
        "title": "Kerala Backwaters & Munnar Family Holiday",
        "category": "Family Holidays",
        "dest_slug": "kerala",
        "duration": "5 Nights / 6 Days",
        "starting_price": "Price on Request",
        "places_covered": "Kochi → Munnar → Thekkady → Alleppey Backwaters",
        "summary": "Misty tea gardens, Periyar wildlife cruise, and an overnight Alleppey kettuvallam houseboat.",
        "overview": "God's Own Country curated for families with seamless Kochi airport pickups, hill-station resorts, and private backwater houseboat experiences.",
        "highlights": "Munnar tea estates & Eravikulam National Park\nThekkady spice plantations & Periyar lake\nOvernight Alleppey traditional houseboat\nFort Kochi Chinese fishing nets",
        "itinerary": (
            "Day 1: Kochi to Munnar | Waterfall stops at Cheeyappara & Valara en route to tea hills.\n"
            "Day 2: Munnar Sightseeing | Tea Museum, Mattupetty Dam, Echo Point & Top Station.\n"
            "Day 3: Munnar to Thekkady | Spice garden tour & Periyar Wildlife Sanctuary boating.\n"
            "Day 4: Thekkady to Alleppey Houseboat | Board private houseboat for backwater cruise & Kerala meals.\n"
            "Day 5: Alleppey to Kochi | Morning disembarkation and Fort Kochi heritage walk.\n"
            "Day 6: Kochi Airport Drop | Departure transfer."
        ),
        "inclusions": "Private AC cab from Kochi to Kochi\nHill resorts + 1-night private houseboat with all meals",
        "exclusions": "Airfare, entry tickets & personal expenses",
        "important_info": "Customizable up to 8 days to include Kovalam & Kanyakumari.",
        "image_path": "/images/dest-kerala.jpg",
        "is_featured": False,
    },
]

CAB_ROUTES_DATA = [
    # 13 explicitly requested city-wise routes
    ("jaipur-to-delhi", "Jaipur to Delhi Cab Service", "Jaipur", "Delhi", "Rajasthan & NCR", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Direct expressway and NH-48 cab service between Jaipur and New Delhi / IGI Airport (T1, T2, T3) for business travellers, families, and airport connections.", "Neemrana Fort Palace\nBehror Highway Plazas\nGurugram CyberHub\nDelhi IGI Airport Terminals", "Sedan (Dzire / Etios) · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–25 Seater", "Can I book a direct cab from Jaipur to Delhi IGI Airport? | Yes, we provide 24x7 doorstep pickups in Jaipur with direct drops to Delhi Terminal 1, 2, or 3.\nAre one-way cabs available on Jaipur to Delhi? | Yes, both one-way drops and round-trip packages are available.", "/images/hero-delhi.jpg"),
    ("jaipur-to-kota", "Jaipur to Kota Taxi Service", "Jaipur", "Kota", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Safe, punctual highway cab service from Jaipur to Kota for student relocations, family visits, and corporate travel via Tonk & Bundi.", "Tonk\nBundi Stepwells & Taragarh\nChambal Riverfront Kota\nSeven Wonders Park", "Hatchback · 4 Seater\nSedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Can I travel Jaipur to Kota via Bundi sightseeing? | Yes, you can request a round-trip or custom halt in Bundi while booking.\nAre student luggage cabs available? | Yes, Sedans, Ertiga SUVs, and Innova Crystas offer ample boot space for hostel/family luggage.", "/images/dest-jaipur.jpg"),
    ("jaipur-to-mathura", "Jaipur to Mathura & Vrindavan Taxi", "Jaipur", "Mathura", "Rajasthan & UP", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Comfortable pilgrimage and family taxi service connecting Jaipur to Shri Krishna Janmabhoomi Mathura, Vrindavan, and Govardhan.", "Mehandipur Balaji (optional halt)\nBharatpur\nShri Krishna Janmabhoomi Mathura\nBanke Bihari & Prem Mandir Vrindavan", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–17 Seater", "Can we include Vrindavan and Govardhan in the same trip? | Yes, our round-trip packages easily cover Mathura, Vrindavan, and Govardhan Parikrama.\nIs same-day return available from Jaipur? | Yes, early morning departure allows same-day darshan and night return.", "/images/dest-agra.jpg"),
    ("jaipur-to-pushkar", "Jaipur to Pushkar Cab Service", "Jaipur", "Pushkar", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Peaceful same-day and weekend cab service from Jaipur to Pushkar Lake, Brahma Temple, and Pushkar desert resorts.", "Dudu Highway Midway\nKishangarh Marble Dumping Yard\nAjmer Sharif Dargah\nPushkar Lake & Brahma Temple", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nForce Urbania · 12–17 Seater", "Can we combine Ajmer Sharif Dargah with Pushkar? | Yes, Ajmer sits right on the way to Pushkar and is easily covered in a single-day round trip.", "/images/dest-pushkar.jpg"),
    ("jaipur-to-jodhpur", "Jaipur to Jodhpur Taxi Service", "Jaipur", "Jodhpur", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Reliable intercity cabs from Jaipur to the Blue City of Jodhpur for Mehrangarh Fort sightseeing, weddings, and airport transfers.", "Ajmer / Pushkar (en route)\nBeawar\nPali\nMehrangarh Fort & Umaid Bhawan Jodhpur", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nForce Urbania · 12–17 Seater", "Do you offer one-way cabs from Jaipur to Jodhpur? | Yes, one-way and multi-day Rajasthan tour cabs are available.", "/images/dest-jodhpur.jpg"),
    ("jaipur-to-ajmer", "Jaipur to Ajmer Cab Service", "Jaipur", "Ajmer", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Smooth NH-48 expressway taxi between Jaipur and Ajmer Sharif Dargah, Ana Sagar Lake, and Mayo College.", "Bagru\nDudu\nKishangarh\nAjmer Sharif Dargah & Ana Sagar Lake", "Hatchback · 4 Seater\nSedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Is same-day round trip available from Jaipur to Ajmer? | Yes, same-day Ajmer and Ajmer + Pushkar packages are our most popular day trips.", "/images/dest-pushkar.jpg"),
    ("jaipur-to-agra", "Jaipur to Agra Taxi Service", "Jaipur", "Agra", "Rajasthan & UP", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Classic heritage highway cab from Jaipur to Agra with optional stops at Abhaneri Stepwell (Chand Baori) and Fatehpur Sikri.", "Dausa\nAbhaneri Chand Baori Stepwell\nBharatpur Bird Sanctuary\nFatehpur Sikri & Taj Mahal", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–20 Seater", "Can we stop at Fatehpur Sikri and Chand Baori on the way? | Yes, both landmarks sit along the Jaipur–Agra corridor and can be included in your itinerary.", "/images/dest-agra.jpg"),
    ("jaipur-to-udaipur", "Jaipur to Udaipur Cab Service", "Jaipur", "Udaipur", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Chauffeur-driven highway cabs from Jaipur to Udaipur, City of Lakes, ideal for family vacations, destination weddings, and business travel.", "Kishangarh\nBhilwara\nChittorgarh Fort (optional detour)\nNathdwara Shrinathji & Eklingji", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nLuxury Cars & Force Urbania", "Can we visit Nathdwara and Chittorgarh on the Jaipur to Udaipur route? | Yes, en-route stops at Chittorgarh Fort or Shrinathji Temple Nathdwara are easily arranged.", "/images/dest-udaipur.jpg"),
    ("jaipur-to-salasar", "Jaipur to Salasar Balaji Taxi", "Jaipur", "Salasar", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Outstation Sedan from ₹11/km", "Dedicated pilgrimage cab service from Jaipur to Salasar Balaji Dham, often combined in a 1-day triangle with Khatu Shyam Ji.", "Chomu\nRingas\nKhatu Shyam Ji Temple\nSalasar Balaji Dham", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–17 Seater", "Can we cover both Khatu Shyam Ji and Salasar Balaji in one day? | Yes, our Jaipur–Khatu Shyam–Salasar–Jaipur pilgrimage cab covers both temples comfortably in one day.", "/images/dest-pushkar.jpg"),
    ("jaisalmer-to-jodhpur", "Jaisalmer to Jodhpur Cab Service", "Jaisalmer", "Jodhpur", "Rajasthan", "intercity", "", "", "Confirmed on Quote · Verified Rajasthan Fleet", "Desert highway transfers from Jaisalmer Fort and Sam Sand Dunes camps directly to Jodhpur Airport, railway station, or hotels.", "Pokhran\nOsian Desert Temples & Dunes\nMehrangarh Fort Jodhpur\nJodhpur Airport (JDH)", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–17 Seater", "Can you pick up directly from Sam Sand Dunes desert camps? | Yes, our drivers pick up directly from Sam or Khuri desert camps in Jaisalmer.", "/images/hero-jaisalmer.jpg"),
    ("taxi-service-in-bikaner", "Taxi Service in Bikaner", "Bikaner", "Bikaner & Outstation", "Rajasthan", "city", "", "", "Confirmed on Quote · Local & Outstation", "Local Bikaner sightseeing cabs for Junagarh Fort and Karni Mata Temple (Deshnoke), plus outstation drops to Jaipur, Jodhpur, and Jaisalmer.", "Junagarh Fort\nLalgarh Palace\nKarni Mata Temple (Deshnoke)\nNational Research Centre on Camel", "Hatchback · 4 Seater\nSedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Do you provide Deshnoke Karni Mata Temple round-trip cabs from Bikaner? | Yes, local Bikaner packages include Junagarh Fort, Camel Farm, and Deshnoke.", "/images/dest-jodhpur.jpg"),
    ("khatu-shyam-taxi-service", "Khatu Shyam Taxi Service", "Jaipur / Ringas", "Khatu Shyam Ji", "Rajasthan", "city", "", "", "Confirmed on Quote · Pilgrimage Special", "Dedicated darshan cab service for Khatu Shyam Ji Temple from Jaipur, Ringas Railway Station, Delhi, and Gurgaon with flexible waiting times.", "Ringas Junction\nKhatu Shyam Ji Mandir\nShyam Kund\nJeen Mata / Salasar Balaji (add-on)", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–25 Seater", "Do you offer night darshan and Ekadashi special cabs to Khatu Shyam Ji? | Yes, our drivers operate 24x7 for Phalgun Mela, Ekadashi, and early-morning mangala aarti.", "/images/dest-pushkar.jpg"),
    ("agra-to-fatehpur-sikri", "Agra to Fatehpur Sikri Cab Service", "Agra", "Fatehpur Sikri", "Uttar Pradesh", "intercity", "", "", "Confirmed on Quote · Half-Day & Full-Day", "Convenient half-day excursion cab from Agra hotels, Taj Mahal, or Agra Cantt to UNESCO World Heritage Fatehpur Sikri and Buland Darwaza.", "Agra Cantt / Taj East Gate\nBuland Darwaza\nPanch Mahal & Jodha Bai Palace\nSalim Chishti Dargah", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–17 Seater", "Can Agra to Fatehpur Sikri be combined with Jaipur drop? | Yes, Fatehpur Sikri lies directly on the Agra–Jaipur highway.", "/images/dest-agra.jpg"),
    # Key city & regional pages from navigation dropdown
    ("jaipur", "Jaipur Taxi & Cab Service", "Jaipur", "Local, Airport & Outstation", "Rajasthan", "city", "", "", "Starting Sedan ₹11/km · Ertiga ₹14/km · Crysta ₹18/km", "Headquartered in Jaipur, SRG Holidays provides 24x7 JAI Airport transfers, 8hr/80km Pink City sightseeing cabs, Khatu Shyam & Salasar trips, and all-Rajasthan outstation taxis.", "Amer Fort\nHawa Mahal\nJal Mahal\nCity Palace & Jantar Mantar\nNahargarh Fort Sunset", "Sedan · 4 Seater (from ₹11/km)\nMaruti Ertiga · 6 Seater (from ₹14/km)\nInnova Crysta · 7 Seater (from ₹18/km)\nTempo Traveller (from ₹25–28/km)\nForce Urbania (from ₹35/km)", "Where is SRG Holidays located in Jaipur? | Our head office is at 56 A Narayan City, Indra Gandhi Nagar, Jagatpura, Jaipur – 302017.\nDo you provide early morning Jaipur Airport pickups? | Yes, 24x7 airport pickups and drops are available.", "/images/dest-jaipur.jpg"),
    ("udaipur", "Udaipur Cab & Sightseeing Service", "Udaipur", "Lakes, Palaces & Outstation", "Rajasthan", "city", "", "", "Confirmed on Quote · Wedding & Tour Fleet", "City of Lakes sightseeing cabs, Udaipur Airport (UDR) transfers, wedding luxury cars, and heritage drives to Kumbhalgarh, Ranakpur, Mount Abu & Jodhpur.", "Lake Pichola & City Palace\nSaheliyon Ki Bari\nSajjangarh Monsoon Palace\nKumbhalgarh & Ranakpur", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nLuxury Wedding Cars & Urbania", "Can we book luxury cars for Udaipur destination weddings? | Yes, we provide decorated bridal sedans and Innova fleets for Udaipur palace weddings.", "/images/dest-udaipur.jpg"),
    ("jodhpur", "Jodhpur Taxi & Blue City Cabs", "Jodhpur", "Blue City & Desert Gateway", "Rajasthan", "city", "", "", "Confirmed on Quote · Local & Outstation", "Blue City fort sightseeing, Jodhpur Airport transfers, corporate SUVs, and desert highway cabs to Jaisalmer and Udaipur.", "Mehrangarh Fort\nJaswant Thada\nUmaid Bhawan Palace\nClock Tower & Mandore Gardens", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "Do you offer Jodhpur to Jaisalmer one-way cabs? | Yes, both one-way drops and round trips to Jaisalmer Sam Sand Dunes are available.", "/images/dest-jodhpur.jpg"),
    ("jaisalmer", "Jaisalmer Taxi & Sam Sand Dunes Cabs", "Jaisalmer", "Golden City & Thar Desert", "Rajasthan", "city", "", "", "Confirmed on Quote · Desert Sightseeing", "Sonar Quila fort tours, Kuldhara, Longewala border day trips, and Sam Sand Dunes desert camp transfers.", "Jaisalmer Golden Fort\nPatwon Ki Haveli\nGadisar Lake\nSam Sand Dunes & Tanot Mata", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "Can we book a cab for Tanot Mata & Longewala Border? | Yes, full-day Jaisalmer border and desert sightseeing cabs are available.", "/images/hero-jaisalmer.jpg"),
    ("ajmer", "Ajmer Taxi Service", "Ajmer", "Pilgrimage & Pushkar Link", "Rajasthan", "city", "", "", "Confirmed on Quote", "Ajmer Sharif Dargah railway pickups, Kishangarh Airport transfers, and Pushkar day trips.", "Ajmer Sharif Dargah\nAna Sagar Lake\nAdhai Din Ka Jhonpra\nPushkar Lake (15 km)", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Are Kishangarh Airport (KQH) pickups available? | Yes, we cover Kishangarh Airport pickups for Ajmer and Pushkar.", "/images/dest-pushkar.jpg"),
    ("bikaner", "Bikaner Cab Service", "Bikaner", "Junagarh & Outstation", "Rajasthan", "city", "", "", "Confirmed on Quote", "Clean AC cabs for Bikaner city heritage, Deshnoke Karni Mata Temple, and outstation routes.", "Junagarh Fort\nLalgarh Palace\nKarni Mata Temple\nGajner Palace", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Can I book Bikaner to Jaipur or Jodhpur cab? | Yes, one-way and round-trip highway cabs run daily.", "/images/dest-jodhpur.jpg"),
    ("mount-abu", "Mount Abu Taxi Service", "Mount Abu", "Aravalli Hill Station", "Rajasthan", "city", "", "", "Confirmed on Quote", "Hill-station sightseeing and Abu Road railway station transfers to Dilwara Temples, Guru Shikhar, and Nakki Lake.", "Dilwara Jain Temples\nNakki Lake\nGuru Shikhar Peak\nSunset Point & Toad Rock", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Do you pick up from Abu Road Railway Station? | Yes, punctual Abu Road to Mount Abu transfers are available.", "/images/dest-udaipur.jpg"),
    ("kota", "Kota Taxi Service", "Kota", "Hadoti & Outstation", "Rajasthan", "city", "", "", "Confirmed on Quote", "Kota local cabs, Chambal riverfront sightseeing, and outstation taxis to Jaipur, Udaipur, and Indore.", "Chambal Riverfront\nGaradia Mahadev\nSeven Wonders Park\nBundi Fort Excursion", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Do you cover Garadia Mahadev sightseeing? | Yes, local full-day Kota cabs cover Garadia Mahadev and city attractions.", "/images/dest-jaipur.jpg"),
    ("khatu-shyam", "Khatu Shyam Ji Cab Service", "Khatu Shyam", "Pilgrimage Taxi", "Rajasthan", "city", "", "", "Confirmed on Quote", "24x7 pilgrimage cabs for Khatu Shyam Ji, Ringas railway pickups, and Salasar Balaji circuit.", "Khatu Shyam Temple\nShyam Kund\nRingas Railway Station\nSalasar Balaji Dham", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "How far is Ringas station from Khatu Shyam Temple? | Our Ringas-to-Khatu shuttle cabs operate round the clock.", "/images/dest-pushkar.jpg"),
    ("delhi", "Delhi & NCR Taxi Service", "New Delhi", "IGI Airport & Outstation", "Delhi NCR", "city", "", "", "Local from ₹1,000 · Outstation Dzire ₹11/km · Crysta ₹20/km", "24x7 Delhi IGI Airport (T1/T2/T3) pickups, local NCR corporate rides (Gurugram, Noida, Faridabad), and Golden Triangle / Himachal / Uttarakhand outstation cabs.", "India Gate & Connaught Place\nRed Fort & Chandni Chowk\nQutub Minar & Humayun's Tomb\nLotus Temple & Akshardham", "Swift Dzire (from ₹11/km)\nMaruti Ertiga (from ₹15–16/km)\nInnova Crysta (from ₹20/km)\nTempo Traveller (from ₹25–30/km)", "What are the outstation terms in Delhi? | Standard outstation billing starts at 300 km/day, ₹300 night charge after 9 PM, with toll, parking & state tax as actuals.", "/images/hero-delhi.jpg"),
    ("dehradun", "Dehradun Taxi & Jolly Grant Airport Cabs", "Dehradun", "Uttarakhand Gateway", "Uttarakhand", "city", "", "", "Sedan from ₹4,000/day · Ertiga ₹5,000/day · Crysta ₹6,500/day", "Jolly Grant Airport (DED) pickups, Mussoorie & Dhanaulti hill taxis, Rishikesh transfers, and Char Dham Yatra departures.", "Robber's Cave & Sahastradhara\nForest Research Institute\nMussoorie Mall Road & Kempty Falls\nRishikesh & Haridwar", "Sedan (from ₹4,000/day)\nErtiga SUV (from ₹5,000/day)\nKia Carens (from ₹5,500/day)\nInnova Crysta (from ₹6,500/day)\nTempo Traveller (from ₹9,500/day)\nForce Urbania (from ₹12,000/day)", "Can I book a cab from Dehradun Airport directly to Mussoorie or Rishikesh? | Yes, 24x7 DED Airport pickups go directly to Mussoorie, Rishikesh, Haridwar, and Delhi.", "/images/dest-himalayas.jpg"),
    ("char-dham", "Char Dham Yatra Cab Service", "Haridwar / Dehradun / Delhi", "Yamunotri · Gangotri · Kedarnath · Badrinath", "Uttarakhand", "regional", "", "", "Confirmed on Quote · Mountain Special Fleet", "Dedicated hill-experienced chauffeurs with Innova Crysta, Ertiga, Force Urbania, and Tempo Travellers for safe 6-to-12 day Char Dham & Do Dham Yatras.", "Yamunotri (Barkot / Janki Chatti)\nGangotri (Uttarkashi / Harsil)\nKedarnath (Guptkashi / Sonprayag)\nBadrinath & Mana Village", "Maruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nForce Urbania · 12–17 Seater\nTempo Traveller · 12–25 Seater", "Are drivers experienced in Garhwal mountain roads? | Yes, every Char Dham vehicle is assigned a hill-certified driver familiar with yatra routes and timings.", "/images/dest-kedarnath.jpg"),
    ("manali", "Manali & Himachal Taxi Service", "Manali", "Himachal Hills", "Himachal Pradesh", "city", "", "", "Confirmed on Quote", "Atal Tunnel, Solang Valley, Hadimba Temple sightseeing and Chandigarh/Delhi-to-Shimla-Manali circuit cabs.", "Hadimba Devi Temple\nSolang Valley & Atal Tunnel\nOld Manali & Vashisht\nShimla & Kullu", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–17 Seater", "Do you provide Chandigarh Airport to Manali cabs? | Yes, Chandigarh (IXC) and Delhi pickups for Shimla & Manali operate daily.", "/images/dest-himalayas.jpg"),
    ("haridwar", "Haridwar Taxi & Ganga Aarti Cabs", "Haridwar", "Pilgrimage & Yatra Hub", "Uttarakhand", "city", "", "", "Confirmed on Quote", "Haridwar station pickups, Har Ki Pauri Ganga Aarti rides, Rishikesh & Neelkanth tours, and Char Dham Yatra departures.", "Har Ki Pauri\nMansa Devi & Chandi Devi\nRishikesh Ram Jhula\nDevprayag & Char Dham Gateway", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller · 12–25 Seater", "Can we book a Tempo Traveller from Haridwar for Kedarnath? | Yes, 12 to 25 seater Tempo Travellers are stationed at Haridwar for Kedarnath & Char Dham.", "/images/dest-varanasi.jpg"),
    ("rishikesh", "Rishikesh Taxi Service", "Rishikesh", "Yoga & Adventure Hub", "Uttarakhand", "city", "", "", "Confirmed on Quote", "Dehradun Airport pickups, rafting camp transfers, Devprayag & Tehri Lake day tours, and direct Delhi cabs.", "Lakshman Jhula & Ram Jhula\nTriveni Ghat & Parmarth Niketan\nNeer Garh Waterfall\nDevprayag Sangam", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "How far is Dehradun Airport from Rishikesh? | We run rapid 24x7 airport transfers between Jolly Grant (DED) and Rishikesh resorts/ashrams.", "/images/dest-himalayas.jpg"),
    ("agra", "Agra & Taj Mahal Taxi Service", "Agra", "Golden Triangle & UP", "Uttar Pradesh", "city", "", "", "Confirmed on Quote", "Sunrise Taj Mahal sightseeing, Agra Cantt pickups, Fatehpur Sikri excursions, and Golden Triangle transfers.", "Taj Mahal & Mehtab Bagh\nAgra Fort\nFatehpur Sikri\nMathura & Vrindavan", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "Can we hire a full-day sightseeing cab in Agra? | Yes, 8hr/80km and full-day Taj, Fort, and Fatehpur Sikri packages are available.", "/images/dest-agra.jpg"),
    ("ayodhya", "Ayodhya Taxi Service", "Ayodhya", "Spiritual Capital", "Uttar Pradesh", "city", "", "", "Confirmed on Quote", "Ayodhya Dham railway & airport pickups, Ram Mandir darshan cabs, and intercity transfers to Varanasi, Prayagraj & Lucknow.", "Ram Janmabhoomi Temple\nHanuman Garhi & Kanak Bhawan\nSaryu Ghat\nPrayagraj & Varanasi", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "Do you provide Lucknow Airport to Ayodhya cabs? | Yes, direct Lucknow (LKO) and Ayodhya Airport transfers are available.", "/images/dest-ayodhya.jpg"),
    ("varanasi", "Varanasi & Kashi Taxi Service", "Varanasi", "Ghats & Spiritual Circuit", "Uttar Pradesh", "city", "", "", "Confirmed on Quote", "LBSI Airport pickups, dawn ghat transfers, Sarnath half-day tours, and Prayagraj-Ayodhya spiritual circuits.", "Dashashwamedh Ghat\nKashi Vishwanath Corridor\nSarnath Buddhist Circuit\nRamnagar Fort", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "Are early morning airport and ghat pickups available? | Yes, 24x7 chauffeur service covers dawn boat ride drops and late arrivals.", "/images/dest-varanasi.jpg"),
    ("goa", "Goa Taxi & Airport Transfer Service", "Goa", "Beaches & Transfers", "Goa", "city", "", "", "Confirmed on Quote", "Dabolim (GOI) & Mopa (GOX) airport transfers, North & South Goa sightseeing cabs, and group Tempo Travellers.", "Calangute, Baga & Anjuna\nFort Aguada\nOld Goa Basilica of Bom Jesus\nPalolem & Colva Beaches", "Hatchback · 4 Seater\nSedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta & Tempo Traveller", "Do you serve both Mopa (GOX) and Dabolim (GOI) airports? | Yes, we provide punctual pickups and drops at both Goa airports.", "/images/dest-goa.jpg"),
    ("lucknow", "Lucknow Taxi Service", "Lucknow", "Awadh & UP Hub", "Uttar Pradesh", "city", "", "", "Confirmed on Quote", "LKO Airport transfers, Nawab heritage tours, and intercity cabs to Ayodhya, Varanasi, Kanpur & Delhi.", "Bara Imambara & Rumi Darwaza\nResidency & Hazratganj\nAyodhya & Prayagraj Links", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Can I book Lucknow Airport to Ayodhya cab? | Yes, one-way and round-trip Ayodhya cabs run daily from Lucknow.", "/images/dest-ayodhya.jpg"),
    ("ahmedabad", "Ahmedabad & Gujarat Taxi Service", "Ahmedabad", "Gujarat Hub", "Gujarat", "city", "", "", "Confirmed on Quote", "SVPI Airport transfers, Statue of Unity day trips, and Dwarka-Somnath-Gir pilgrimage tours.", "Sabarmati Ashram & Riverfront\nAdalaj Stepwell\nStatue of Unity (Kevadia)\nDwarka & Somnath", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller", "Do you offer Ahmedabad to Statue of Unity or Dwarka cabs? | Yes, full Gujarat pilgrimage and sightseeing circuits are available.", "/images/dest-pushkar.jpg"),
    ("dwarka", "Dwarka & Somnath Taxi Service", "Dwarka", "Saurashtra Pilgrimage", "Gujarat", "city", "", "", "Confirmed on Quote", "Dwarkadhish Temple, Bet Dwarka, Nageshwar Jyotirlinga, Porbandar, and Somnath coastal tours.", "Dwarkadhish Temple\nNageshwar Jyotirlinga\nBet Dwarka\nSomnath Temple", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Can we combine Dwarka, Somnath & Gir in one cab? | Yes, multi-day Saurashtra packages are arranged from Ahmedabad or Rajkot.", "/images/dest-pushkar.jpg"),
    ("indore", "Indore & Ujjain Taxi Service", "Indore", "Malwa & Jyotirlinga Hub", "Madhya Pradesh", "city", "", "", "Confirmed on Quote", "Indore Airport transfers, Ujjain Mahakaleshwar & Omkareshwar Jyotirlinga darshan cabs, and Bhopal/Mandu tours.", "Rajwada & Chhappan Dukan\nMahakaleshwar Temple Ujjain\nOmkareshwar Jyotirlinga\nMandu Heritage", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater", "Are same-day Indore to Ujjain and Omkareshwar cabs available? | Yes, Jyotirlinga darshan day trips operate daily.", "/images/dest-udaipur.jpg"),
    ("chandigarh", "Chandigarh Taxi Service", "Chandigarh", "Punjab & Himachal Gateway", "Chandigarh", "city", "", "", "Confirmed on Quote", "IXC Airport pickups, Shimla-Manali-Dharamshala hill cabs, and Amritsar / Delhi expressway transfers.", "Rock Garden & Sukhna Lake\nShimla & Kasauli\nManali & Kullu\nAmritsar Golden Temple", "Sedan · 4 Seater\nMaruti Ertiga · 6 Seater\nInnova Crysta · 7 Seater\nTempo Traveller & Urbania", "Do you offer Chandigarh Airport to Shimla & Manali cabs? | Yes, all Himachal circuits start directly from Chandigarh Airport or Railway Station.", "/images/dest-amritsar.jpg"),
    # Regional pages
    ("rajasthan-taxi", "Rajasthan Cab & Tour Taxi Network", "Jaipur / Udaipur / Jodhpur", "All Rajasthan Cities", "Rajasthan", "regional", "", "", "Confirmed on Quote · Jaipur HQ Fleet", "State-wide Rajasthan cab operations covering Jaipur, Udaipur, Jodhpur, Jaisalmer, Ajmer, Pushkar, Bikaner, Mount Abu, Kota, and Khatu Shyam Ji.", "Jaipur Pink City\nUdaipur City of Lakes\nJodhpur & Jaisalmer Desert\nKhatu Shyam & Salasar", "Sedan · Ertiga · Innova Crysta · Force Urbania · Tempo Traveller · Luxury Coaches", "Are all Rajasthan cities covered by SRG Holidays? | Yes, with our Jaipur head office and statewide partners, we cover every district and tourist circuit in Rajasthan.", "/images/dest-jaipur.jpg"),
    ("himachal-taxi", "Himachal Pradesh Cab Service", "Shimla / Manali / Dharamshala", "Himachal Hills", "Himachal Pradesh", "regional", "", "", "Confirmed on Quote · Hill-Trained Drivers", "Mountain-certified cab fleet for Shimla, Manali, Kullu, Dharamshala, McLeodganj, Dalhousie, and Solan from Chandigarh or Delhi.", "Shimla & Kufri\nManali & Solang Valley\nDharamshala & Dalhousie", "Sedan · Ertiga · Innova Crysta · Tempo Traveller", "Can we book a multi-city Himachal circuit? | Yes, customizable 4 to 10 day Himachal cab packages are available.", "/images/dest-himalayas.jpg"),
    ("uttarakhand-taxi", "Uttarakhand & Garhwal Cab Network", "Dehradun / Haridwar / Rishikesh", "Hills & Char Dham", "Uttarakhand", "regional", "", "", "Dehradun Day Rate from ₹4,000/day", "Complete Uttarakhand mobility covering Dehradun, Mussoorie, Nainital, Rishikesh, Haridwar, Jim Corbett, Auli, and Char Dham Yatra.", "Mussoorie & Dhanaulti\nNainital & Jim Corbett\nChar Dham Shrines", "Sedan · Ertiga · Kia Carens · Innova Crysta · Urbania · Tempo Traveller", "Do you operate in Kumaon (Nainital/Corbett) as well as Garhwal? | Yes, both Garhwal and Kumaon hills are covered.", "/images/dest-kedarnath.jpg"),
    ("uttar-pradesh-taxi", "Uttar Pradesh Taxi & Pilgrimage Network", "Agra / Varanasi / Ayodhya / Lucknow", "Heritage & Spiritual UP", "Uttar Pradesh", "regional", "", "", "Confirmed on Quote", "Taj Mahal sightseeing, Mathura-Vrindavan darshan, Ayodhya Ram Mandir, Prayagraj Sangam, and Varanasi ghat transfers.", "Agra & Fatehpur Sikri\nMathura & Vrindavan\nAyodhya, Prayagraj & Varanasi", "Sedan · Ertiga · Innova Crysta · Tempo Traveller", "Can we book a Varanasi–Prayagraj–Ayodhya multi-day cab? | Yes, private multi-day spiritual cabs are our specialty.", "/images/dest-varanasi.jpg"),
    ("haryana-taxi", "Haryana & NCR Cab Service", "Gurugram / Faridabad / Panipat", "NCR & Highway Corridor", "Haryana", "regional", "", "", "Confirmed on Quote", "Corporate and outstation cabs across Gurugram, Faridabad, Panipat, Ambala, Kurukshetra, and Karnal.", "Gurugram Cyber City\nKurukshetra Brahma Sarovar\nAmbala & Chandigarh Corridor", "Sedan · Ertiga · Innova Crysta · Luxury Sedans", "Do you provide corporate employee and airport cabs in Gurugram? | Yes, 24x7 corporate and IGI Airport rides cover Gurugram and NCR.", "/images/hero-delhi.jpg"),
    ("madhya-pradesh-taxi", "Madhya Pradesh Cab Service", "Indore / Bhopal / Ujjain", "Heart of India", "Madhya Pradesh", "regional", "", "", "Confirmed on Quote", "Heritage and Jyotirlinga taxi services across Bhopal, Indore, Ujjain, Gwalior, Jabalpur, and Khajuraho.", "Ujjain Mahakaleshwar\nBhopal & Sanchi Stupa\nGwalior Fort & Khajuraho", "Sedan · Ertiga · Innova Crysta · Tempo Traveller", "Can we book Ujjain + Omkareshwar Jyotirlinga cab from Indore? | Yes, 1-to-3 day Mahakal & Omkareshwar trips operate daily.", "/images/dest-udaipur.jpg"),
    ("gujarat-taxi", "Gujarat Taxi & Pilgrimage Fleet", "Ahmedabad / Dwarka / Somnath", "Saurashtra & Kutch", "Gujarat", "regional", "", "", "Confirmed on Quote", "Ahmedabad, Surat, Vadodara, Rajkot, Dwarka, and Somnath cab rentals with experienced Gujarat drivers.", "Ahmedabad & Statue of Unity\nDwarkadhish & Somnath\nGir & Rann of Kutch", "Sedan · Ertiga · Innova Crysta · Tempo Traveller", "Are multi-day Gujarat pilgrimage tours available? | Yes, Dwarka–Somnath–Gir–Ahmedabad circuits can be customized anytime.", "/images/dest-pushkar.jpg"),
    ("goa-taxi", "Goa Regional Cab & Airport Network", "North & South Goa", "All Goa Beaches & Airports", "Goa", "regional", "", "", "Confirmed on Quote", "24x7 Mopa (GOX) and Dabolim (GOI) airport transfers plus Calangute, Baga, Anjuna, Candolim, Vasco & Madgaon local cabs.", "North Goa Beach Belt\nOld Goa Heritage\nSouth Goa Resorts & Dudhsagar", "Hatchback · Sedan · Ertiga · Innova Crysta · Tempo Traveller", "Are Tempo Travellers available for Goa group holidays? | Yes, 12 and 17 seater Tempo Travellers are available for group transfers and sightseeing.", "/images/dest-goa.jpg"),
]

AIRPORTS_DATA = [
    ("Jaipur Airport", "JAI", "Jaipur (Sanganer)", "Terminal 1 & Terminal 2 · Domestic & International", "24x7 doorstep pickups and drops from Jaipur International Airport to Jaipur hotels, Khatu Shyam, Ajmer, and all Rajasthan cities.", "/images/dest-jaipur.jpg"),
    ("Delhi Airport", "DEL", "New Delhi (IGI)", "Terminals T1, T2 & T3 · Domestic & International", "Flight-tracked pickups at Indira Gandhi International Airport for NCR, Agra Taj Mahal, Jaipur expressway, and Haridwar/Dehradun.", "/images/hero-delhi.jpg"),
    ("Dehradun Airport", "DED", "Jolly Grant, Dehradun", "Main Arrival & Departure Terminal", "Direct hill transfers from Jolly Grant Airport to Mussoorie, Rishikesh, Haridwar, and Char Dham Yatra starting points.", "/images/dest-himalayas.jpg"),
    ("Lucknow Airport", "LKO", "Chaudhary Charan Singh", "Terminal T3 & T2 · Domestic & International", "Seamless transfers from Lucknow Airport to city hotels, Ayodhya Ram Mandir, Prayagraj, and Varanasi.", "/images/dest-ayodhya.jpg"),
    ("Ahmedabad Airport", "AMD", "Sardar Vallabhbhai Patel", "Domestic T1 & International T2", "Punctual Ahmedabad Airport pickups for corporate parks, Gandhinagar, Vadodara, Udaipur, and Dwarka-Somnath tours.", "/images/dest-pushkar.jpg"),
    ("Goa Airport", "GOI / GOX", "Dabolim & Manohar (Mopa)", "Both South Goa (GOI) & North Goa (GOX)", "Hassle-free transfers from both Goa airports directly to Calangute, Baga, Candolim, Panjim, and South Goa resorts.", "/images/dest-goa.jpg"),
    ("Indore Airport", "IDR", "Devi Ahilyabai Holkar", "Integrated Terminal", "Reliable pickups for Indore business districts, Ujjain Mahakaleshwar Temple, and Omkareshwar Jyotirlinga.", "/images/dest-udaipur.jpg"),
    ("Chandigarh Airport", "IXC", "Shaheed Bhagat Singh", "Integrated Terminal (Mohali)", "Gateway airport transfers for Chandigarh, Shimla, Kasauli, Manali, and Dharamshala family tours.", "/images/dest-amritsar.jpg"),
    ("Bangalore Airport", "BLR", "Kempegowda International", "Terminals T1 & T2", "Executive sedans and SUVs for Bengaluru IT corridors, Mysuru, Coorg, and South India tours.", "/images/dest-kerala.jpg"),
    ("Mumbai Airport", "BOM", "Chhatrapati Shivaji Maharaj", "Terminals T1 & T2", "24x7 Mumbai Airport pickups for South Mumbai, BKC, Pune expressway, Lonavala, and Nashik.", "/images/dest-goa.jpg"),
    ("Hyderabad Airport", "HYD", "Rajiv Gandhi International", "Shamshabad Main Terminal", "Comfortable airport pickups for HITEC City, Charminar tours, Ramoji Film City, and Srisailam.", "/images/dest-jodhpur.jpg"),
]

# Genuine verified reviews preserved verbatim from srgholiday.com
TESTIMONIALS_DATA = [
    ("Rajasthan Moments", "Wonderful services. Nice driver and clean car. Highly recommended.", 5, "Rajasthan Tour", "Jaipur"),
    ("Saral Kandoi", "We had booked an Urbania for 6 days. It was a wonderful experience. Mr. Meena was very helpful during the trip. I am looking forward to booking cabs for my future trips from SRG Holidays.", 5, "6-Day Force Urbania Trip", "Rajasthan"),
    ("Amit Khandelwal", "Very good experience with SRG Holidays. Nice vehicle and good driver behaviour. No problem at all. Good journey.", 5, "Outstation Cab", "India"),
    ("Gaurav Anand", "Quite professional drivers. Aware of all the routes, which helps you cover famous spots while avoiding city traffic.", 5, "City Sightseeing", "Jaipur"),
    ("Rambilash", "Great experience with SRG Holidays Pvt Ltd. We booked a Jaipur taxi service for a 5-day trip. Our driver Ritik was polite and drove safely. The Ertiga SUV was neat, clean, and comfortable. Highly recommend this Jaipur cab service for a family trip.", 5, "5-Day Jaipur Ertiga Trip", "Jaipur"),
    ("Aiza Abid", "Great experience. The driver was very cooperative. Enjoyed the whole trip comfortably. 10/10.", 5, "Private Cab Journey", "India"),
    ("Sanjay Pinjwani", "They sent me a new car, and the driver was also good. Overall, had a great experience with SRG Holidays.", 5, "Cab Rental", "India"),
    ("Suraj Muthreja", "I had a great experience with SRG Holidays Group. They arranged cabs in a short time for my urgent request. Thanks, Team.", 5, "Urgent Cab Booking", "India"),
    ("Dr. Siddharth Shankar Sharma", "Wonderful experience. I recommend this company as they charged the lowest amount and provided 5-star service as promised.", 5, "Tour & Cab Service", "India"),
    ("Krishna Agrawal", "Amazing service and overall experience at a competitive price. Worth a try if you want a worry-free trip.", 5, "Holiday Travel", "India"),
    ("Darshana V", "Always on time, super cooperative, reliable, and trustworthy. I come all the way from Tamil Nadu and always choose to travel with them from Jaipur.", 5, "Repeat Traveller from Tamil Nadu", "Jaipur"),
]

FAQS_EXTRA = [
    ("Q1. What services can I book with SRG Holidays Pvt Ltd?", "Cab booking, taxi service, airport transfers, tour packages, wedding car rental, corporate travel solutions, local sightseeing taxis, and outstation cabs across India.", "Cab Booking"),
    ("Q2. Do you provide services across India?", "Yes, through an all-India travel network covering major cities, airports, and tourist destinations.", "Nationwide Services"),
    ("Q3. Can I book both cabs and tour packages?", "Yes, you can book outstation cabs, local taxis, airport transfers, holiday packages, and customised travel plans in one place.", "Tour Packages"),
    ("Q4. Are corporate travel and event transport available?", "Yes, corporate cab services, employee transportation, event transportation, and business travel solutions are available.", "Corporate Travel"),
    ("Q5. Do you offer wedding transportation services?", "Yes, wedding car rental, luxury wedding cars, guest transportation, and baraat vehicle arrangements are available.", "Wedding Transportation"),
    ("Q6. Can travel agents and tour operators partner with you?", "Yes, tour operators, travel agencies, destination management companies, and travel planners can partner with SRG Holidays for reliable transport and ground travel services.", "Taxi Services"),
    ("Q7. What types of vehicles are available?", "Vehicle options include hatchbacks, sedans, SUVs, Innova Crysta, Ertiga, Tempo Traveller, Force Urbania, luxury cars, and tourist buses.", "Available Vehicles"),
    ("Q8. Why choose SRG Holidays Pvt Ltd?", "SRG Holidays offers nationwide cab services, airport transfers, transparent pricing, professional drivers, and dedicated travel support under one platform.", "Booking Process"),
    ("What payment methods are accepted?", "Once your trip availability and fare are confirmed by our Jaipur desk, payments can be completed via UPI, bank transfer (NEFT/IMPS), or our official Razorpay payment link.", "Payment Methods"),
    ("How far in advance should I book an airport transfer?", "We recommend booking airport pickups at least 4–6 hours ahead so we can assign your chauffeur and share driver contact details before your flight lands, though urgent requests are also handled 24x7.", "Airport Transfers"),
]

BLOG_POSTS_DATA = [
    (
        "jaipur-2-day-heritage-cab-guide",
        "Jaipur in 2 Days: Best Fort & Palace Route by Private Cab",
        "Rajasthan Tourism",
        "Dec 2026",
        "4 min read",
        "Cover Amer Fort, Jal Mahal, Hawa Mahal, City Palace, and Nahargarh sunset without parking hassles.",
        "Jaipur's heritage monuments sit across two distinct zones — the walled Pink City core and the Amer hillside corridor. Planning them in sequence saves up to two hours of traffic time.\n\nDay 1 works best starting early at Amer Fort at 8:00 AM before midday crowds, followed by Jaigarh or Nahargarh Fort, a photo stop at Jal Mahal, and lunch near the old city.\n\nDay 2 covers Hawa Mahal, City Palace, Jantar Mantar, and evening bazaar shopping at Johari and Bapu Bazaar with a dedicated chauffeur waiting nearby.",
        "/images/dest-jaipur.jpg",
    ),
    (
        "char-dham-yatra-vehicle-guide",
        "Choosing the Right Vehicle for Char Dham Yatra: SUV vs Urbania",
        "Travel Tips",
        "Dec 2026",
        "5 min read",
        "Practical seating, luggage, and mountain-comfort tips for families travelling from Haridwar or Delhi.",
        "The 9–11 day Char Dham circuit across Yamunotri, Gangotri, Kedarnath, and Badrinath involves long mountain stretches where suspension comfort and driver experience matter far more than base fare.\n\nFor 4–6 family members, an Innova Crysta or Ertiga keeps climbing gradients smooth with ample boot space. For 9–17 pilgrims, a Force Urbania or Tempo Traveller lets the whole group travel together.\n\nAlways verify hill-experienced chauffeurs, morning departure buffers, and pre-confirmed route plans before setting off.",
        "/images/dest-kedarnath.jpg",
    ),
    (
        "golden-triangle-delhi-agra-jaipur",
        "Golden Triangle Road Trip: Delhi, Agra & Jaipur Itinerary",
        "Destination Guides",
        "Nov 2026",
        "5 min read",
        "How to pace India's most popular 4–6 day circuit with smooth expressway travel and sunrise Taj views.",
        "Connecting Delhi, Agra, and Jaipur by private cab gives you complete control over sunrise timings at the Taj Mahal and scenic en-route halts like Fatehpur Sikri and Chand Baori.\n\nStart with Delhi airport pickup, take the Yamuna Expressway to Agra for sunset Mehtab Bagh and sunrise Taj Mahal, then drive onward to Jaipur for forts and royal cuisine.",
        "/images/dest-agra.jpg",
    ),
    (
        "jaipur-to-udaipur-road-trip",
        "Jaipur to Udaipur Road Trip: Best Routes, Halts & Travel Tips",
        "Route Information",
        "Nov 2026",
        "4 min read",
        "Turn your intercity transfer between Jaipur and Udaipur into a smooth, scenic Rajasthan heritage drive.",
        "Driving from Jaipur to Udaipur connects Rajasthan's Pink City with the City of Lakes via Kishangarh, Bhilwara, and optional stops at Chittorgarh Fort or Nathdwara.\n\nBooking a private chauffeur-driven Sedan or Innova Crysta lets families depart after breakfast, break comfortably at highway midway plazas, and arrive in Udaipur in time for sunset along Fateh Sagar Lake.",
        "/images/dest-udaipur.jpg",
    ),
    (
        "dehradun-to-delhi-road-trip",
        "Dehradun to Delhi Road Trip & Expressway Travel Guide",
        "Distance Guides",
        "Oct 2026",
        "4 min read",
        "Everything travellers should know about morning departures, highway stops, and Jolly Grant Airport links.",
        "The Dehradun–Delhi corridor is one of North India's busiest routes for families, students, and hill travellers returning from Mussoorie or Rishikesh.\n\nLeaving Dehradun early morning or mid-morning helps bypass city bottlenecks around Roorkee and Muzaffarnagar while keeping airport transfers to Delhi IGI smooth and predictable.",
        "/images/dest-himalayas.jpg",
    ),
    (
        "varanasi-ayodhya-spiritual-circuit",
        "Varanasi & Ayodhya Travel Guide: Ghats, Timings & Transfers",
        "Indian Travel Experiences",
        "Oct 2026",
        "4 min read",
        "Tips for dawn boat rides at Dashashwamedh Ghat and smooth intercity transfers to Ayodhya.",
        "Varanasi is best experienced before dawn along the ghats followed by Kashi Vishwanath darshan, while Sarnath offers a peaceful afternoon half-day trip.\n\nWith improved highway connectivity, combining Varanasi, Prayagraj, and Ayodhya in a single chauffeur-driven itinerary is comfortable for senior citizens and families.",
        "/images/dest-varanasi.jpg",
    ),
    (
        "kashmir-valley-family-tips",
        "Planning a Stress-Free Kashmir Family Trip: Srinagar, Gulmarg & Pahalgam",
        "Travel Guides",
        "Oct 2026",
        "5 min read",
        "Airport transfers, Dal Lake shikara timings, and pacing day trips comfortably for families.",
        "Srinagar Airport arrivals flow smoothly when your cab is scheduled directly to your Dal Lake houseboat or Boulevard hotel.\n\nKeep at least 5–6 days so Gulmarg, Sonamarg, and Pahalgam feel unhurried with buffer time for weather and photography stops.",
        "/images/dest-kashmir.jpg",
    ),
    (
        "jaipur-airport-transfer-tips",
        "Jaipur Airport (JAI) & Delhi Airport (DEL) Pickup Checklist",
        "Travel Tips",
        "Sep 2026",
        "3 min read",
        "How to share flight numbers and terminal details for zero-wait airport arrivals.",
        "Sharing your flight number and arrival terminal lets your assigned chauffeur track delays in real time and wait at the designated pickup bay.\n\nFor groups with extra check-in suitcases, opting for an Ertiga or Innova Crysta prevents cramped luggage space.",
        "/images/fleet-sedan.jpg",
    ),
    (
        "wedding-guest-fleet-planning",
        "How to Coordinate Wedding Guest Transport & Luxury Cars in Jaipur",
        "Rajasthan Tourism",
        "Sep 2026",
        "4 min read",
        "Organizing airport shuttles, Innova fleets, and decorated bridal cars with one coordinator.",
        "Destination weddings run on tight timelines across sangeet venues, airports, and resort check-ins.\n\nAssigning dedicated sedans for VIP families and Tempo Travellers for group shuttles keeps every baraat and guest arrival punctual.",
        "/images/fleet-luxury.jpg",
    ),
]


def seed_full(apps, schema_editor):
    HomepageSlide = apps.get_model("enquiries", "HomepageSlide")
    Service = apps.get_model("enquiries", "Service")
    Vehicle = apps.get_model("enquiries", "Vehicle")
    Destination = apps.get_model("enquiries", "Destination")
    TourPackage = apps.get_model("enquiries", "TourPackage")
    CabRoute = apps.get_model("enquiries", "CabRoute")
    AirportService = apps.get_model("enquiries", "AirportService")
    BlogPost = apps.get_model("enquiries", "BlogPost")
    Testimonial = apps.get_model("enquiries", "Testimonial")
    FAQ = apps.get_model("enquiries", "FAQ")

    if not HomepageSlide.objects.exists():
        for i, (title, loc, reg, cap, img, link) in enumerate(HERO_SLIDES):
            HomepageSlide.objects.create(
                title=title,
                location_label=loc,
                region=reg,
                caption=cap,
                image_path=img,
                cta_link=link,
                order=i,
                is_published=True,
            )

    # Update / enrich services
    for i, (name, slug, cat, summary, highlights, img) in enumerate(SERVICES_DATA):
        obj = Service.objects.filter(name=name).first()
        if obj is None and slug == "corporate-travel":
            obj = Service.objects.filter(name="Corporate & Events").first()
        if obj is None:
            obj = Service(name=name)
        obj.slug = slug
        obj.category = cat
        obj.summary = summary
        obj.highlights = highlights
        obj.image_path = img
        obj.order = i
        obj.is_published = True
        obj.save()

    # Update / enrich vehicles
    for i, (name, slug, cat, seats, luggage, ac_info, ideal_for, summary, img, featured) in enumerate(VEHICLES_DATA):
        obj = Vehicle.objects.filter(slug=slug).first() or Vehicle.objects.filter(name__iexact=name).first()
        if obj is None and slug == "sedan":
            obj = Vehicle.objects.filter(name="Sedan").first()
        elif obj is None and slug == "maruti-ertiga":
            obj = Vehicle.objects.filter(name="Ertiga").first()
        elif obj is None and slug == "force-urbania":
            obj = Vehicle.objects.filter(name="Urbania").first()
        if obj is None:
            obj = Vehicle(name=name)
        obj.name = name
        obj.slug = slug
        obj.category = cat
        obj.seats = seats
        obj.luggage = luggage
        obj.ac_info = ac_info
        obj.ideal_for = ideal_for
        obj.summary = summary
        obj.image_path = img
        obj.is_featured = featured
        obj.order = i
        obj.is_published = True
        obj.save()

    # Enrich existing destinations with image_path, region, summary, is_featured
    for d in Destination.objects.all():
        info = DESTINATION_IMAGE_MAP.get(d.slug)
        if info:
            img, region, summary, featured = info
            if not d.image_path:
                d.image_path = img
            if not d.region:
                d.region = region
            if not d.summary:
                d.summary = summary
            d.is_featured = featured
            d.save()

    base_order = Destination.objects.count()
    for offset, (slug, name, state, region, summary, highlights, best_time, img, featured) in enumerate(EXTRA_DESTINATIONS):
        d = Destination.objects.filter(slug=slug).first() or Destination(slug=slug, name=name)
        d.state = state
        d.region = region
        d.summary = summary
        d.highlights = highlights
        d.best_time = best_time
        d.image_path = img
        d.is_featured = featured
        d.order = base_order + offset
        d.is_published = True
        d.save()

    # Seed Tour Packages
    if not TourPackage.objects.exists():
        for i, p in enumerate(PACKAGES_DATA):
            dest = Destination.objects.filter(slug=p["dest_slug"]).first()
            TourPackage.objects.create(
                slug=p["slug"],
                title=p["title"],
                category=p["category"],
                destination=dest,
                duration=p["duration"],
                starting_price=p["starting_price"],
                places_covered=p["places_covered"],
                summary=p["summary"],
                overview=p["overview"],
                highlights=p["highlights"],
                itinerary=p["itinerary"],
                inclusions=p["inclusions"],
                exclusions=p["exclusions"],
                important_info=p["important_info"],
                image_path=p["image_path"],
                is_featured=p["is_featured"],
                order=i,
                is_published=True,
            )

    # Seed Cab Routes
    for i, r in enumerate(CAB_ROUTES_DATA):
        slug, title, origin, dest_city, region, rkind, dist, dur, fare, overview, stops, vehs, faqs, img = r
        CabRoute.objects.update_or_create(
            slug=slug,
            defaults={
                "title": title,
                "origin": origin,
                "destination_city": dest_city,
                "region": region,
                "route_kind": rkind,
                "distance_info": dist,
                "duration_info": dur,
                "fare_info": fare,
                "overview": overview,
                "popular_stops": stops,
                "vehicle_options": vehs,
                "faqs": faqs,
                "image_path": img,
                "order": i,
                "is_published": True,
            },
        )

    # Seed Airports
    if not AirportService.objects.exists():
        for i, (name, iata, city, term, summary, img) in enumerate(AIRPORTS_DATA):
            AirportService.objects.create(
                name=name,
                iata_code=iata,
                city=city,
                terminal_info=term,
                summary=summary,
                image_path=img,
                order=i,
                is_published=True,
            )

    # Seed Genuine SRG Testimonials
    if not Testimonial.objects.exists():
        for i, (author, text, rating, trip, loc) in enumerate(TESTIMONIALS_DATA):
            Testimonial.objects.create(
                author=author,
                text=text,
                rating=rating,
                trip_label=trip,
                location=loc,
                order=i,
                is_published=True,
            )

    # Categorize existing FAQs and add srgholiday.com verified FAQs
    for f in FAQ.objects.all():
        q_lower = f.question.lower()
        if "airport" in q_lower:
            f.category = "Airport Transfers"
        elif "outstation" in q_lower:
            f.category = "Taxi Services"
        elif "package" in q_lower:
            f.category = "Tour Packages"
        elif "vehicle" in q_lower:
            f.category = "Available Vehicles"
        elif "confirm" in q_lower:
            f.category = "Booking Process"
        else:
            f.category = "Cab Booking"
        f.save()

    existing_qs = set(FAQ.objects.values_list("question", flat=True))
    faq_order = FAQ.objects.count()
    for q, a, cat in FAQS_EXTRA:
        if q not in existing_qs:
            FAQ.objects.create(question=q, answer=a, category=cat, order=faq_order, is_published=True)
            faq_order += 1

    # Seed Blog Posts
    for i, (slug, title, cat, pub, read_t, excerpt, content, img) in enumerate(BLOG_POSTS_DATA):
        BlogPost.objects.update_or_create(
            slug=slug,
            defaults={
                "title": title,
                "category": cat,
                "author": "SRG Holidays Travel Desk",
                "published_label": pub,
                "read_time": read_t,
                "excerpt": excerpt,
                "content": content,
                "image_path": img,
                "order": i,
                "is_published": True,
            },
        )


class Migration(migrations.Migration):
    dependencies = [("enquiries", "0005_airportservice_blogpost_cabroute_homepageslide_and_more")]
    operations = [migrations.RunPython(seed_full, migrations.RunPython.noop)]
