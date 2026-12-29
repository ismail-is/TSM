import type { LandingPageContent } from "@/components/ServiceRoutePageView";

export const SERVICE_PAGES = {
  airport: {
    slug: "/airport-taxi-mangalore",
    breadcrumbLabel: "Mangalore Airport Taxi (IXE)",
    eyebrow: "Bajpe Airport Transfers · 24/7",
    h1: "Mangalore Airport Taxi (IXE) Pickup & Drop",
    intro:
      "Pre-booked airport pickups and drops at Mangalore International Airport (IXE), Bajpe, day and night. Call or WhatsApp +91 8861505754 with your flight number and destination for your fare.",
    whatsappPrefill:
      "Hi TSM Travels, I need a Mangalore Airport (IXE) taxi. Please share the fare.",
    defaultTripType: "Airport (IXE)",
    defaultDrop: "Mangalore Airport (IXE), Bajpe",
    defaultVehicle: "Sedan (4 seats)",
    photoSrc: "/images/cars/12.jpeg",
    photoLabel: "Mangalore Airport (IXE) Pickup Cab",
    photoExpectedPath: "/public/images/fleet/airport-taxi-mangalore.jpg",
    photoAlt: "TSM Travels taxi ready for Mangalore Airport IXE pickup and drop",
    quickFacts: [
      { label: "Airport Served", value: "Mangalore Intl. Airport (IXE), Bajpe" },
      { label: "Booking Hours", value: "24/7 — Day & Night Flights" },
      { label: "Vehicles Available", value: "Sedan, Ertiga, Innova Crysta, TT" },
      { label: "Fare Confirmation", value: "Told on Call or WhatsApp First" },
    ],
    sections: [
      {
        heading: "How Mangalore Airport (IXE) Pickups Work with TSM Travels",
        paragraphs: [
          "Mangalore International Airport (IXE) sits on the tabletop hill at Bajpe, roughly 13 to 15 kilometres from Hampankatta depending on the road taken. Early-morning departures to Bangalore, Mumbai or the Gulf and late-night arrivals mean travellers often need a confirmed cab waiting outside rather than searching for a ride after landing.",
          "When you book a Mangalore airport taxi with TSM Travels, you share your flight number, landing or departure time, passenger count and luggage count on call or WhatsApp. We confirm the vehicle type and fare up front, then share your driver's name and mobile number before pickup so you can coordinate directly as soon as you collect your bags.",
          "If your flight arrival shifts slightly, let our desk know on WhatsApp or call +91 8861505754 so we can adjust the driver's reporting time at the Bajpe terminal.",
        ],
        bullets: [
          "Pickups and drops across Hampankatta, Kadri, Bejai, Kankanady, Surathkal, Ullal and city hotels.",
          "Direct airport cabs to Manipal, Udupi, NITK Surathkal, Dharmasthala, Kukke Subramanya, Bekal and Coorg.",
          "Early-morning 3:00 AM–5:00 AM drops from your home or hotel to IXE terminal.",
          "Choice of Sedan (4 seats), Ertiga (6 seats), Innova Crysta (6/7 seats) or 12-seat Tempo Traveller for families with extra suitcases.",
        ],
      },
      {
        heading: "Airport Transfers Beyond Mangalore City — Manipal, Udupi & Coastal Towns",
        paragraphs: [
          "A large share of passengers landing at Bajpe airport are heading straight out of Mangalore city — university students and parents travelling to Manipal and Udupi, families visiting coastal temples, or resort guests heading south toward Bekal or east into Coorg. Booking an outstation-ready cab directly from IXE saves changing vehicles in town with heavy luggage.",
          "For Manipal and Udupi airport transfers (roughly 60 km from Mangalore), our drivers take the coastal highway past Surathkal and Mulki and drop you straight at your college gate, hospital, hotel or residence. For Coorg, Dharmasthala or Kukke Subramanya, we suggest an Ertiga or Innova Crysta if you are carrying multiple large bags alongside four or more passengers.",
        ],
      },
      {
        heading: "What to Share When Asking for an Airport Cab Fare",
        paragraphs: [
          "Because airport parking, waiting time and exact distance vary by pickup area — for instance, Bajpe to Hampankatta versus Bajpe to Ullal, Surathkal or Manipal — we quote each trip clearly before confirming.",
          "Send four details on WhatsApp (+91 8861505754): whether it is an airport pickup or drop, your exact locality or hotel, travel date and flight time, and how many passengers and big suitcases you have. Our Hampankatta desk replies promptly with the vehicle option and clear fare.",
        ],
      },
    ],
    vehicleOptionsHeading: "Vehicles for Mangalore Airport (IXE) Transfers",
    vehicleOptionsIntro:
      "Pick a vehicle based on both seat count and suitcase space — Gulf and international flights often carry extra check-in bags.",
    vehicleOptions: [
      {
        vehicle: "Sedan",
        seats: "4 seats",
        suitedFor: "1–3 passengers with standard cabin and check-in luggage for city or Udupi drops.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a Sedan for Mangalore Airport (IXE) transfer.",
      },
      {
        vehicle: "Ertiga",
        seats: "6 seats",
        suitedFor: "Small families (4–5 people) or 3–4 passengers carrying extra airport suitcases.",
        whatsappText:
          "Hi TSM Travels, please share the fare for an Ertiga for Mangalore Airport (IXE) transfer.",
      },
      {
        vehicle: "Innova Crysta",
        seats: "6 / 7 seats",
        suitedFor: "Families, corporate visitors and direct IXE highway runs to Manipal, Coorg or Bekal.",
        whatsappText:
          "Hi TSM Travels, please share the fare for an Innova Crysta for Mangalore Airport (IXE) transfer.",
      },
      {
        vehicle: "Tempo Traveller",
        seats: "12 seats",
        suitedFor: "Larger family arrivals or wedding groups landing together at IXE with heavy baggage.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 12-seat Tempo Traveller for Mangalore Airport (IXE) pickup.",
      },
    ],
    faqs: [
      {
        question: "Do you provide late-night and early-morning pickups at Mangalore Airport (IXE)?",
        answer:
          "Yes, we operate 24/7 for both early-morning departures and late-night arrivals at Bajpe airport.",
      },
      {
        question: "Can I book a cab directly from Mangalore Airport to Manipal or Udupi?",
        answer:
          "Yes. Send your flight time, passenger count and drop address in Manipal or Udupi, and we will arrange a direct pickup from IXE.",
      },
      {
        question: "Which car should I pick if we have 4 passengers and 4 large suitcases?",
        answer:
          "For 4 passengers with 4 full-size suitcases, an Ertiga or Innova Crysta is more comfortable than a standard Sedan because of boot space.",
      },
      {
        question: "How is the Mangalore airport taxi fare confirmed?",
        answer:
          "Call or WhatsApp +91 8861505754 with your pickup/drop area and vehicle choice. We tell you the fare clearly before you confirm the booking.",
      },
    ],
    relatedHeading: "Related Taxi Services & Airport Routes",
    relatedLinks: [
      {
        title: "Mangalore to Udupi & Manipal Taxi",
        description: "Direct ~60 km highway rides from Bajpe airport or city.",
        href: "/mangalore-to-udupi-taxi",
      },
      {
        title: "Innova & Innova Crysta Cabs",
        description: "6/7-seater comfort for airport families and highway travel.",
        href: "/innova-cab-mangalore",
      },
      {
        title: "Mangalore to Coorg Taxi",
        description: "Direct IXE pickup to Madikeri resorts and homestays (~135 km).",
        href: "/mangalore-to-coorg-taxi",
      },
      {
        title: "Outstation Taxi Mangalore",
        description: "One-way and round-trip cabs across Karnataka, Kerala and Goa.",
        href: "/outstation-taxi-mangalore",
      },
    ],
  },

  outstation: {
    slug: "/outstation-taxi-mangalore",
    breadcrumbLabel: "Outstation Taxi Mangalore",
    eyebrow: "One-Way & Round-Trip Highway Cabs",
    h1: "Outstation Taxi from Mangalore",
    intro:
      "Hire an outstation cab from Mangalore with an experienced highway driver for coastal drives, Western Ghats hill trips, temple circuits and intercity drops. Available 24/7 from Sedan to 49-seat buses.",
    whatsappPrefill:
      "Hi TSM Travels, I need an outstation taxi from Mangalore. Please share the fare.",
    defaultTripType: "Outstation",
    defaultVehicle: "Innova Crysta (6/7 seats)",
    photoSrc: "/images/cars/7.jpeg",
    photoLabel: "Outstation Highway Cab — TSM Travels",
    photoExpectedPath: "/public/images/fleet/outstation-taxi-mangalore.jpg",
    photoAlt: "TSM Travels outstation taxi available from Mangalore",
    quickFacts: [
      { label: "Trip Options", value: "One-Way Drops & Round Trips" },
      { label: "Popular Corridors", value: "Udupi, Coorg, Mysore, Bangalore, Goa" },
      { label: "Fleet Range", value: "4-Seat Sedan to 49-Seat Bus" },
      { label: "Dispatch Desk", value: "Hampankatta, Mangalore (24/7)" },
    ],
    sections: [
      {
        heading: "One-Way Drops, Same-Day Returns & Multi-Day Tours from Mangalore",
        paragraphs: [
          "Travel out of Mangalore covers very different road conditions depending on where you are heading: flat coastal highways north toward Udupi, Kundapura, Murudeshwar and Goa; short cross-border runs south to Bekal in Kasaragod; and winding Western Ghats climbs east toward Dharmasthala, Kukke Subramanya, Coorg (Madikeri), Mysore and Bangalore.",
          "TSM Travels arranges outstation taxis from Mangalore tailored to how your trip actually runs. If you only need a point-to-point drop to Bangalore, Mysore, Udupi or Goa, ask for a one-way taxi quote. If your family is visiting temples in Dharmasthala and Kukke Subramanya and returning to Mangalore the same evening, or spending three days exploring Coorg, we confirm a round-trip or multi-day package with clear daily terms before you leave.",
        ],
        bullets: [
          "Coastal north corridor: Surathkal, Udupi (approx. 60 km), Manipal, Kollur (approx. 129 km), Murudeshwar (approx. 159 km) and Goa (approx. 366 km).",
          "Temple & ghat routes: Dharmasthala (approx. 73 km), Kukke Subramanya (approx. 110 km) and combined coastal-temple circuits.",
          "Hill & city highways: Bekal (approx. 64 km), Coorg (approx. 135 km), Mysore (approx. 253 km), Bangalore (approx. 344 km) and Tirupati (approx. 602 km).",
          "Pickup from Hampankatta, Mangalore Airport (IXE), Mangalore Central/Junction railway stations, Surathkal or Ullal.",
        ],
      },
      {
        heading: "Temple Circuits & Family Tour Cabs",
        paragraphs: [
          "Many families landing at Mangalore Airport or arriving by train at Mangalore Central plan a 1-day to 4-day Dakshina Kannada and Udupi temple circuit. Common combinations include Mangalore – Dharmasthala – Kukke Subramanya in one or two days, or Mangalore – Udupi Sri Krishna Matha – Kollur Mookambika – Murudeshwar.",
          "Because our drivers run these routes every week, they know realistic road timings, ghat traffic hours and sensible meal stops without rushing senior citizens or children. Tell us the temples or resorts on your list and how many days you have, and we will help sequence the pickup timing and recommend the right vehicle.",
        ],
      },
      {
        heading: "Choosing the Right Vehicle & Understanding Outstation Fares",
        paragraphs: [
          "Outstation fares depend on total road distance, number of days, vehicle category, toll charges, state permit (where entering Kerala, Goa or Andhra Pradesh) and driver allowance. Rather than showing misleading base numbers online, our Hampankatta desk gives you a straight total estimate on call or WhatsApp once you share your itinerary.",
          "For 1 to 3 passengers on short highway drops, a 4-seat Sedan keeps costs economical. For 4 to 7 passengers or any ghat-road climb to Coorg, Mysore or Bangalore with luggage, an Ertiga or Innova Crysta offers noticeably better legroom and hill comfort. Groups of 8 to 12 travel together easily in a 12-seat Tempo Traveller.",
        ],
      },
    ],
    vehicleOptionsHeading: "Outstation Fleet Options from Mangalore",
    vehicleOptionsIntro:
      "Every outstation vehicle comes with a licensed driver familiar with coastal and Western Ghats highways.",
    vehicleOptions: [
      {
        vehicle: "Sedan",
        seats: "4 seats",
        suitedFor: "1–3 passengers for Udupi, Bekal, Dharmasthala or solo intercity drops.",
        whatsappText:
          "Hi TSM Travels, please share outstation fare for a 4-seat Sedan from Mangalore.",
      },
      {
        vehicle: "Ertiga",
        seats: "6 seats",
        suitedFor: "Budget-friendly family day trips and short multi-stop outstation plans.",
        whatsappText:
          "Hi TSM Travels, please share outstation fare for a 6-seat Ertiga from Mangalore.",
      },
      {
        vehicle: "Innova Crysta",
        seats: "6 / 7 seats",
        suitedFor: "Long highway trips to Coorg, Mysore, Bangalore, Goa and Tirupati.",
        whatsappText:
          "Hi TSM Travels, please share outstation fare for an Innova Crysta from Mangalore.",
      },
      {
        vehicle: "Tempo Traveller",
        seats: "12 seats",
        suitedFor: "Joint family temple circuits and Coorg/Goa group holidays.",
        whatsappText:
          "Hi TSM Travels, please share outstation fare for a 12-seat Tempo Traveller from Mangalore.",
      },
      {
        vehicle: "Mini Bus & Bus",
        seats: "22, 25, 33 & 49 seats",
        suitedFor: "College tours, wedding parties and large pilgrimage groups.",
        whatsappText:
          "Hi TSM Travels, please share outstation fare for a Mini Bus / Bus from Mangalore.",
      },
    ],
    faqs: [
      {
        question: "Do you provide one-way outstation drops from Mangalore?",
        answer:
          "Yes, we arrange both one-way drops and round-trip outstation taxis depending on your route and travel date. Share your drop city on WhatsApp for the fare.",
      },
      {
        question: "Can we combine Dharmasthala and Kukke Subramanya in one outstation cab?",
        answer:
          "Yes, combining Dharmasthala and Kukke Subramanya in a single day or overnight trip is one of our most common bookings from Mangalore.",
      },
      {
        question: "Are inter-state trips to Bekal (Kerala), Goa and Tirupati available?",
        answer:
          "Yes. We run regular outstation cabs from Mangalore to Bekal, Goa and Tirupati. State permit and toll details are explained clearly before booking.",
      },
      {
        question: "When do we know the exact outstation fare?",
        answer:
          "As soon as you send your destinations, travel dates and vehicle choice on call or WhatsApp (+91 8861505754), we confirm the fare before your trip.",
      },
    ],
    relatedHeading: "Popular Outstation Route Guides",
    relatedLinks: [
      {
        title: "Mangalore to Coorg Taxi",
        description: "Approx. 135 km via Sampaje Ghat to Madikeri & resorts.",
        href: "/mangalore-to-coorg-taxi",
      },
      {
        title: "Mangalore to Udupi Taxi",
        description: "Approx. 60 km via Surathkal to Sri Krishna Matha & Manipal.",
        href: "/mangalore-to-udupi-taxi",
      },
      {
        title: "Mangalore to Dharmasthala Taxi",
        description: "Approx. 73 km for same-day darshan & family visits.",
        href: "/mangalore-to-dharmasthala-taxi",
      },
      {
        title: "Mangalore to Kukke Subramanya Taxi",
        description: "Approx. 110 km temple trip & Dharmasthala combo.",
        href: "/mangalore-to-kukke-subramanya-taxi",
      },
    ],
  },

  innova: {
    slug: "/innova-cab-mangalore",
    breadcrumbLabel: "Innova & Innova Crysta Cab",
    eyebrow: "6 & 7-Seater Highway & Family SUV",
    h1: "Innova & Innova Crysta Cab in Mangalore",
    intro:
      "Book a 6 or 7-seater Innova / Innova Crysta cab in Mangalore with a driver for airport pickups, corporate visits, Coorg and Goa road trips, and family temple circuits.",
    whatsappPrefill:
      "Hi TSM Travels, I want to book an Innova / Innova Crysta cab in Mangalore. Please share the fare.",
    defaultTripType: "Outstation",
    defaultVehicle: "Innova Crysta (6/7 seats)",
    photoSrc: "/images/cars/15.jpeg",
    photoLabel: "Innova Crysta (6/7 Seats) — TSM Travels",
    photoExpectedPath: "/public/images/fleet/innova-crysta-cab-mangalore.jpg",
    photoAlt: "Toyota Innova Crysta 6 and 7-seater cab for hire in Mangalore",
    quickFacts: [
      { label: "Seating Layout", value: "6 or 7 Passengers + Driver" },
      { label: "Ideal Trips", value: "Highways, IXE Airport, Corporate, Tours" },
      { label: "Pickup Areas", value: "Hampankatta, Bajpe IXE, Surathkal, Ullal" },
      { label: "Availability", value: "24/7 Local & Outstation" },
    ],
    sections: [
      {
        heading: "Why Families & Corporate Travellers Pick Innova Crysta in Mangalore",
        paragraphs: [
          "Coastal Karnataka trips often combine humid daytime weather, long stretches of two-lane and four-lane highway, and steep Western Ghats climbs toward Coorg, Subramanya, Mysore or Bangalore. A well-kept Innova or Innova Crysta handles those road changes comfortably, keeping second-row and third-row passengers relaxed over multi-hour journeys.",
          "At TSM Travels, our Innova and Innova Crysta cabs are the first choice for visiting executives flying into Mangalore Airport (IXE), multi-generation families travelling with elders to Dharmasthala, Udupi or Kollur, and groups of 5 to 7 people heading to Coorg homestays or Bekal resorts.",
        ],
        bullets: [
          "Strong AC cooling across all three rows for coastal summers and humid monsoon drives.",
          "Choice of 6-seater (captain seats in middle row) or 7-seater (bench middle row) subject to availability — mention your preference when booking.",
          "Stable suspension and highway power on Sampaje, Charmadi and Shiradi ghat sections.",
          "Generous luggage flexibility when travelling with 4 to 5 passengers and full-size airport bags.",
        ],
      },
      {
        heading: "Local, Airport & Outstation Uses for Innova Cabs",
        paragraphs: [
          "You can hire an Innova cab in Mangalore for short local hourly packages — for example, multiple business meetings across Hampankatta, Baikampady industrial area, Surathkal and Ullal — or for single airport transfers to Bajpe (IXE), Manipal and Udupi.",
          "For longer intercity plans such as Mangalore to Bangalore (approx. 344 km), Mangalore to Mysore (approx. 253 km), Mangalore to Goa (approx. 366 km) or Mangalore to Tirupati (approx. 602 km), an Innova Crysta keeps the drive steady and gives passengers room to stretch during 6 to 10 hour highway runs.",
        ],
      },
      {
        heading: "How to Check Innova Cab Fare & Availability",
        paragraphs: [
          "During weekend holidays, festival dates and wedding seasons in Dakshina Kannada and Udupi, Innova Crysta bookings fill up earlier than standard sedans. If your travel dates are fixed, sending a quick WhatsApp message a few days ahead helps us lock in the exact seating configuration you need.",
          "Call or WhatsApp +91 8861505754 with your pickup point, destinations, travel dates and passenger count. We confirm the fare clearly before you commit — no hidden surprises.",
        ],
      },
    ],
    vehicleOptionsHeading: "Comparing Innova Crysta with Nearby Cab Sizes",
    vehicleOptionsIntro:
      "Not sure whether Ertiga, Innova Crysta or Tempo Traveller fits your group best? Here is a quick comparison.",
    vehicleOptions: [
      {
        vehicle: "Ertiga",
        seats: "6 seats",
        suitedFor: "Cost-effective option for 4–5 passengers on shorter Mangalore, Udupi or Dharmasthala trips.",
        whatsappText:
          "Hi TSM Travels, please compare fare for Ertiga vs Innova Crysta for my Mangalore trip.",
      },
      {
        vehicle: "Innova Crysta",
        seats: "6 / 7 seats",
        suitedFor: "Best highway ride quality for 4–7 passengers, senior citizens, corporate travel and ghat roads.",
        whatsappText:
          "Hi TSM Travels, please share the fare for an Innova Crysta cab in Mangalore.",
      },
      {
        vehicle: "Tempo Traveller",
        seats: "12 seats",
        suitedFor: "Recommended once your group exceeds 7 passengers or carries heavy family tour luggage.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 12-seat Tempo Traveller in Mangalore.",
      },
    ],
    faqs: [
      {
        question: "How many passengers and bags fit comfortably in an Innova Crysta?",
        answer:
          "An Innova Crysta seats 6 or 7 passengers plus the driver. With 5 passengers, you get ample luggage space; with all 6 or 7 seats occupied, medium bags fit best — tell us your bag count when booking.",
      },
      {
        question: "Can I book an Innova cab for Mangalore Airport (IXE) pickup to Manipal?",
        answer:
          "Yes, we run daily Innova and Innova Crysta pickups from Mangalore Airport (IXE) to Manipal, Udupi, Hampankatta, Surathkal and Coorg.",
      },
      {
        question: "Do you offer both 6-seater and 7-seater Innova Crysta cabs?",
        answer:
          "Yes, both 6-seat and 7-seat layouts are available. Mention your preference when calling or messaging on WhatsApp so we confirm availability.",
      },
      {
        question: "How do I get the exact fare for an Innova cab in Mangalore?",
        answer:
          "Call or WhatsApp +91 8861505754 with your route and dates. We confirm the fare before your journey begins.",
      },
    ],
    relatedHeading: "Popular Trips Booked with Innova Cabs",
    relatedLinks: [
      {
        title: "Mangalore Airport Taxi (IXE)",
        description: "24/7 pickups and drops at Bajpe airport.",
        href: "/airport-taxi-mangalore",
      },
      {
        title: "Mangalore to Coorg Taxi",
        description: "Smooth ghat-road comfort to Madikeri & resorts.",
        href: "/mangalore-to-coorg-taxi",
      },
      {
        title: "Tempo Traveller (12 Seats)",
        description: "Need more than 7 seats? Travel together in one vehicle.",
        href: "/tempo-traveller-mangalore",
      },
      {
        title: "View Full Fleet",
        description: "Compare Sedan, Ertiga, Innova Crysta, TT & buses.",
        href: "/fleet",
      },
    ],
  },

  tempoTraveller: {
    slug: "/tempo-traveller-mangalore",
    breadcrumbLabel: "Tempo Traveller Mangalore",
    eyebrow: "12-Seater Group Vehicle with Driver",
    h1: "12-Seater Tempo Traveller in Mangalore",
    intro:
      "Keep your whole family or team together in one 12-seater Tempo Traveller from TSM Travels. Ideal for Mangalore temple circuits, Coorg and Bekal holidays, airport group pickups and wedding transport.",
    whatsappPrefill:
      "Hi TSM Travels, I want to book a 12-seater Tempo Traveller in Mangalore. Please share the fare.",
    defaultTripType: "Tour",
    defaultVehicle: "Tempo Traveller (12 seats)",
    photoSrc: "/images/cars/26.jpeg",
    photoLabel: "12-Seater Tempo Traveller — TSM Travels",
    photoExpectedPath:
      "/public/images/fleet/tempo-traveller-12-seater-mangalore.jpg",
    photoAlt: "12-seater Tempo Traveller available for hire in Mangalore",
    quickFacts: [
      { label: "Seating Capacity", value: "12 Passengers + Driver" },
      { label: "Common Trips", value: "Temple Tours, Coorg, Goa, Weddings" },
      { label: "Booking Options", value: "Day Hire & Multi-Day Outstation" },
      { label: "Office Desk", value: "Hampankatta, Mangalore (24/7)" },
    ],
    sections: [
      {
        heading: "When a 12-Seater Tempo Traveller Beats Booking Two Separate Cars",
        paragraphs: [
          "Once a group crosses 7 people, splitting into two sedans or two SUVs means double coordination at every highway stop, separate parking, and family members separated across two vehicles. A 12-seater Tempo Traveller lets 8 to 12 passengers travel together in one spacious cabin with high headroom and proper luggage space.",
          "TSM Travels supplies 12-seater Tempo Travellers in Mangalore for family pilgrimages, college friend trips, corporate team offsites, airport group transfers from Bajpe (IXE) and wedding guest movement across Dakshina Kannada and Udupi.",
        ],
        bullets: [
          "Comfortable upright seating with aisle space so elders can board and step down easily.",
          "Dedicated luggage space for multi-day trips to Coorg, Mysore, Goa or Tirupati.",
          "Experienced local drivers accustomed to temple-town parking in Dharmasthala, Kukke Subramanya, Udupi and Kollur.",
          "Pickups anywhere in Mangalore — Hampankatta, Kadri, Surathkal, Ullal, railway stations or Mangalore Airport (IXE).",
        ],
      },
      {
        heading: "Popular Tempo Traveller Routes from Mangalore",
        paragraphs: [
          "Our 12-seater Tempo Traveller is frequently hired for multi-stop coastal and ghat itineraries: 1-day or 2-day Dharmasthala and Kukke Subramanya darshan, Udupi – Kollur Mookambika – Murudeshwar temple circuits, weekend Coorg sightseeing covering Madikeri and Abbey Falls, and Bekal resort transfers.",
          "For longer 3-to-5 day group holidays to Mysore, Bangalore, Goa or Tirupati, travelling in a single Tempo Traveller keeps the schedule unified and simplifies tolls and parking.",
        ],
      },
      {
        heading: "Booking Tips for 12-Seater Tempo Traveller Hire",
        paragraphs: [
          "For weekend dates, public holidays and school vacation periods, we recommend messaging us a few days ahead so we can hold a 12-seater for your itinerary. Send your travel dates, approximate route (or list of temples/places), pickup location in Mangalore and headcount to +91 8861505754.",
          "If your group grows beyond 12 people, we can smoothly upgrade your enquiry to our 22-seater Mini Bus or 25, 33 and 49-seater buses without you needing to search for another operator.",
        ],
      },
    ],
    vehicleOptionsHeading: "Group Vehicles Available at TSM Travels",
    vehicleOptionsIntro:
      "Compare our 12-seater Tempo Traveller with our larger Mini Bus and full-size buses.",
    vehicleOptions: [
      {
        vehicle: "Innova Crysta",
        seats: "6 / 7 seats",
        suitedFor: "Smaller groups of 5–7 passengers who prefer an SUV.",
        whatsappText:
          "Hi TSM Travels, please share the fare for an Innova Crysta for our group.",
      },
      {
        vehicle: "Tempo Traveller",
        seats: "12 seats",
        suitedFor: "8–12 passengers for temple circuits, Coorg trips, weddings and airport groups.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 12-seater Tempo Traveller in Mangalore.",
      },
      {
        vehicle: "Mini Bus",
        seats: "22 seats",
        suitedFor: "13–22 passengers for wedding guests, corporate outings and large families.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 22-seater Mini Bus in Mangalore.",
      },
      {
        vehicle: "Bus (25 / 33 / 49 Seats)",
        seats: "25, 33 & 49 seats",
        suitedFor: "Large wedding parties, college tours and multi-day pilgrimage buses.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 25/33/49-seater Bus in Mangalore.",
      },
    ],
    faqs: [
      {
        question: "How many people can travel in your Tempo Traveller?",
        answer:
          "Our Tempo Traveller seats 12 passengers plus the driver. For 13 to 22 passengers, we recommend our 22-seater Mini Bus.",
      },
      {
        question: "Can we hire a Tempo Traveller for a 1-day Dharmasthala and Kukke Subramanya trip?",
        answer:
          "Yes, a 1-day or 2-day family pilgrimage to Dharmasthala and Kukke Subramanya is one of our most frequent Tempo Traveller bookings.",
      },
      {
        question: "Can the Tempo Traveller pick up our group from Mangalore Airport (IXE) or Central Railway Station?",
        answer:
          "Yes, we provide direct pickups from Bajpe airport (IXE), Mangalore Central, Mangalore Junction, hotels and homes across Mangalore.",
      },
      {
        question: "How do I get the fare for a Tempo Traveller in Mangalore?",
        answer:
          "Call or WhatsApp +91 8861505754 with your dates, destinations and pickup point. We confirm the fare before your trip starts.",
      },
    ],
    relatedHeading: "More Group Transport & Tour Pages",
    relatedLinks: [
      {
        title: "Mini Bus & Bus Hire (22–49 Seats)",
        description: "22-seat Mini Bus plus 25, 33 and 49-seat buses.",
        href: "/mini-bus-hire-mangalore",
      },
      {
        title: "Mangalore to Dharmasthala Taxi",
        description: "Approx. 73 km temple route details & vehicles.",
        href: "/mangalore-to-dharmasthala-taxi",
      },
      {
        title: "Mangalore to Kukke Subramanya Taxi",
        description: "Approx. 110 km pilgrimage travel from Mangalore.",
        href: "/mangalore-to-kukke-subramanya-taxi",
      },
      {
        title: "Wedding Car & Guest Transport",
        description: "Wedding cars plus guest shuttles across Mangalore.",
        href: "/wedding-car-rental-mangalore",
      },
    ],
  },

  miniBus: {
    slug: "/mini-bus-hire-mangalore",
    breadcrumbLabel: "Mini Bus & Bus Hire",
    eyebrow: "22, 25, 33 & 49-Seater Group Coaches",
    h1: "Mini Bus (22-Seater) & Bus Hire in Mangalore",
    intro:
      "Hire a 22-seat Mini Bus or 25, 33 and 49-seat buses in Mangalore for weddings, college excursions, corporate team outings and outstation pilgrimage tours. Confirmed directly through our Hampankatta travel desk.",
    whatsappPrefill:
      "Hi TSM Travels, I want to enquire about Mini Bus (22 seats) or Bus (25/33/49 seats) hire in Mangalore.",
    defaultTripType: "Outstation",
    defaultVehicle: "Mini Bus (22 seats)",
    photoSrc: "/images/cars/mini-bus-mangalore.jpg",
    photoLabel: "22-Seat Mini Bus & Buses — TSM Travels",
    photoExpectedPath: "/public/images/cars/mini-bus-mangalore.jpg",
    photoAlt: "22-seater Mini Bus and full-size buses for hire in Mangalore",
    quickFacts: [
      { label: "Mini Bus Size", value: "22 Seats" },
      { label: "Bus Sizes", value: "25, 33 & 49 Seats" },
      { label: "Key Events", value: "Weddings, Colleges, Outings, Pilgrimages" },
      { label: "Direct Desk", value: "Hampankatta, Mangalore (24/7)" },
    ],
    sections: [
      {
        heading: "Right-Sized Buses for Weddings, Colleges & Group Tours in Mangalore",
        paragraphs: [
          "Organising group transport in Mangalore is much simpler when one local operator handles every seating tier. Instead of squeezing into undersized vans or paying for empty seats on a full-size coach, TSM Travels offers four clear bus capacities: a nimble 22-seat Mini Bus along with 25-seat, 33-seat and 49-seat buses.",
          "Our 22-seat Mini Bus is especially practical on narrower approach roads around wedding halls, residential layouts in Hampankatta, Ullal or Surathkal, and temple parking areas where a 49-seat coach takes extra room to manoeuvre. For larger wedding baraat parties, university trips around Mangalore and Manipal, or full-group pilgrimage tours to Tirupati, Goa or Mysore, our 25, 33 and 49-seat buses move everyone together on one schedule.",
        ],
        bullets: [
          "22-seat Mini Bus: suited for 13 to 22 guests, wedding hall shuttles, office day outings and family temple visits.",
          "25-seat and 33-seat Buses: middle-ground coaches for medium wedding groups, school/college sections and corporate teams.",
          "49-seat Bus: full-capacity transport for large wedding functions, institutional tours and multi-day outstation trips.",
          "Can be paired with Sedans or Innova Crysta cabs for bride/groom family cars alongside guest buses.",
        ],
      },
      {
        heading: "Local Wedding Shuttles & Multi-Day Outstation Bus Trips",
        paragraphs: [
          "For Mangalore weddings, you often need punctual shuttle runs between hotels, homes, churches or temples and the reception hall — sometimes starting early morning for muhurtham timings and wrapping up late evening. Tell our desk the exact venue names, pickup stops and reporting hours so we assign a driver who knows the locality and parking access.",
          "For outstation bus hire to Udupi, Dharmasthala, Kukke Subramanya, Kollur, Coorg, Murudeshwar, Mysore, Bangalore, Goa or Tirupati, we plan the route with realistic highway speeds and clear fare terms covering vehicle hire, driver allowance, tolls and inter-state permits where applicable.",
        ],
      },
      {
        heading: "How to Confirm a Mini Bus or Bus Booking",
        paragraphs: [
          "Because wedding dates and college excursion seasons cluster on specific weekends and auspicious dates in Dakshina Kannada, booking early gives you the best choice of 22, 25, 33 or 49-seat vehicles. Call or WhatsApp +91 8861505754 — or visit our office at Ground Floor, GHS, Opposite Tara Clinic, Hampankatta, Mangalore 575001 — to discuss your schedule and get a written fare confirmation before your event.",
        ],
      },
    ],
    vehicleOptionsHeading: "Mini Bus & Bus Seating Options in Mangalore",
    vehicleOptionsIntro:
      "Select the seating tier that matches your headcount and tap WhatsApp to check availability and fare.",
    vehicleOptions: [
      {
        vehicle: "Tempo Traveller",
        seats: "12 seats",
        suitedFor: "Smaller groups (8–12 people) before stepping up to a Mini Bus.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 12-seat Tempo Traveller in Mangalore.",
      },
      {
        vehicle: "Mini Bus",
        seats: "22 seats",
        suitedFor: "13–22 passengers for weddings, office outings and coastal temple trips.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 22-seat Mini Bus in Mangalore.",
      },
      {
        vehicle: "Mid-Size Bus (25 / 33 Seats)",
        seats: "25 or 33 seats",
        suitedFor: "Medium wedding parties, corporate groups and college departments.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 25 or 33-seat Bus in Mangalore.",
      },
      {
        vehicle: "Full-Size Bus",
        seats: "49 seats",
        suitedFor: "Large wedding guest lists, institutional tours and long pilgrimage trips.",
        whatsappText:
          "Hi TSM Travels, please share the fare for a 49-seat Bus in Mangalore.",
      },
    ],
    faqs: [
      {
        question: "What bus seating sizes can I hire from TSM Travels in Mangalore?",
        answer:
          "We provide 22-seat Mini Buses as well as 25-seat, 33-seat and 49-seat buses, plus 12-seat Tempo Travellers for smaller groups.",
      },
      {
        question: "Can we book both a Mini Bus for wedding guests and cars for the family?",
        answer:
          "Yes. Many Mangalore families book a 22-seat or 33-seat bus for guests along with Sedans or Innova Crysta cabs for close family members through our single Hampankatta desk.",
      },
      {
        question: "Do your buses travel outstation from Mangalore to Tirupati, Goa or Mysore?",
        answer:
          "Yes, we provide outstation Mini Bus and full-size bus hire from Mangalore across Karnataka, Kerala, Goa and Tirupati.",
      },
      {
        question: "Can we visit your Hampankatta office before confirming a large bus booking?",
        answer:
          "Yes, you are welcome to call +91 8861505754 or visit Ground Floor, GHS, Opposite Tara Clinic, Hampankatta, Mangalore 575001.",
      },
    ],
    relatedHeading: "Related Group & Event Services",
    relatedLinks: [
      {
        title: "Tempo Traveller (12 Seats)",
        description: "Compact group vehicle for 8 to 12 passengers.",
        href: "/tempo-traveller-mangalore",
      },
      {
        title: "Wedding Car Rental Mangalore",
        description: "Chauffeur-driven wedding cars and guest pickups.",
        href: "/wedding-car-rental-mangalore",
      },
      {
        title: "Outstation Taxi Mangalore",
        description: "Highway travel details across South India.",
        href: "/outstation-taxi-mangalore",
      },
      {
        title: "Contact Hampankatta Office",
        description: "Office address, map and 24/7 phone line.",
        href: "/contact",
      },
    ],
  },

  wedding: {
    slug: "/wedding-car-rental-mangalore",
    breadcrumbLabel: "Wedding Car Rental",
    eyebrow: "Wedding Cars & Guest Transport in Mangalore",
    h1: "Wedding Car Rental in Mangalore",
    intro:
      "Arrange clean, chauffeur-driven wedding cars alongside guest cabs, Tempo Travellers and buses in Mangalore. Punctual pickups for early muhurtham ceremonies, church weddings, receptions and airport guest arrivals.",
    whatsappPrefill:
      "Hi TSM Travels, I want to enquire about wedding car rental and guest transport in Mangalore.",
    defaultTripType: "Local",
    defaultVehicle: "Innova Crysta (6/7 seats)",
    photoSrc: "/images/cars/35.jpeg",
    photoLabel: "Wedding Car Rental — TSM Travels Mangalore",
    photoExpectedPath: "/public/images/fleet/wedding-car-mangalore.jpg",
    photoAlt: "Chauffeur-driven wedding car rental service in Mangalore",
    quickFacts: [
      { label: "Service Scope", value: "Bridal/Family Cars + Guest Shuttles" },
      { label: "Fleet Options", value: "Sedan, Ertiga, Innova Crysta, TT, Buses" },
      { label: "Coverage", value: "Mangalore, Surathkal, Ullal, Udupi" },
      { label: "Coordination", value: "Single Desk in Hampankatta" },
    ],
    sections: [
      {
        heading: "Dependable Wedding Cars & Full Guest Transport Under One Roof",
        paragraphs: [
          "Weddings in Mangalore — whether a morning temple muhurtham, a church ceremony, a Nikah or an evening reception — run on tight schedules and often involve guests arriving from Mangalore Airport (IXE), Mangalore Central railway station, Udupi, Kasaragod and Bangalore. Coordinating five separate drivers on wedding morning adds unnecessary stress for the family.",
          "With TSM Travels, you can plan the main family cars (Sedan or Innova Crysta) together with guest transport (Ertiga, 12-seat Tempo Traveller, 22-seat Mini Bus or 25/33/49-seat buses) through one local point of contact in Hampankatta.",
        ],
        bullets: [
          "Clean, neat, well-kept vehicles reporting ahead of your scheduled timing.",
          "Experienced local drivers familiar with major Mangalore, Surathkal, Ullal and Udupi wedding halls and churches.",
          "Airport (IXE) and railway station pickups for out-of-town relatives arriving before the function.",
          "Flexible local hourly packages or full-day wedding bookings with clear fare confirmation beforehand.",
        ],
      },
      {
        heading: "Planning Your Wedding Vehicle Schedule Smoothly",
        paragraphs: [
          "To keep your wedding day smooth, share three details when you enquire: the function dates and reporting times (including whether the car needs extra time for floral decoration before pickup), the venue and home/hotel addresses, and an estimate of how many guests need shuttle transport.",
          "If you have relatives flying into Bajpe airport in batches over two days, send us their flight arrival times on WhatsApp so we can line up Sedans, Ertigas or Innova Crystas neatly without anyone waiting outside the terminal.",
        ],
      },
      {
        heading: "Direct Local Desk Support Before & During Your Function",
        paragraphs: [
          "Because TSM Travels operates from our physical office in Hampankatta (Ground Floor, GHS, Opposite Tara Clinic, Mangalore 575001), families can call +91 8861505754 or drop by in person while preparing their wedding checklist. We confirm vehicle types, driver contacts and full fare terms clearly ahead of the wedding date.",
        ],
      },
    ],
    vehicleOptionsHeading: "Vehicles Commonly Booked for Mangalore Weddings",
    vehicleOptionsIntro:
      "Mix and match family cars with guest shuttles from a single fleet.",
    vehicleOptions: [
      {
        vehicle: "Sedan",
        seats: "4 seats",
        suitedFor: "Bride/groom local transfers, relatives and IXE airport guest pickups.",
        whatsappText:
          "Hi TSM Travels, please share wedding car rental fare for a Sedan in Mangalore.",
      },
      {
        vehicle: "Innova Crysta",
        seats: "6 / 7 seats",
        suitedFor: "Immediate family members, elders and comfortable venue-to-venue travel.",
        whatsappText:
          "Hi TSM Travels, please share wedding car rental fare for an Innova Crysta in Mangalore.",
      },
      {
        vehicle: "Tempo Traveller",
        seats: "12 seats",
        suitedFor: "Close family groups and out-of-town guests staying at city hotels.",
        whatsappText:
          "Hi TSM Travels, please share wedding fare for a 12-seat Tempo Traveller in Mangalore.",
      },
      {
        vehicle: "Mini Bus & Bus",
        seats: "22, 25, 33 & 49 seats",
        suitedFor: "Moving wedding guests together between homes, halls and temples.",
        whatsappText:
          "Hi TSM Travels, please share wedding fare for a Mini Bus / Bus in Mangalore.",
      },
    ],
    faqs: [
      {
        question: "Can we book cars and a guest bus together for a Mangalore wedding?",
        answer:
          "Yes. We arrange Sedans, Ertigas, Innova Crysta cabs, 12-seat Tempo Travellers and 22 to 49-seat buses together under one booking.",
      },
      {
        question: "Do you handle early-morning wedding pickups?",
        answer:
          "Yes, we operate 24/7 and regularly handle early-morning muhurtham reporting times across Mangalore, Surathkal, Ullal and Udupi.",
      },
      {
        question: "Can you pick up our wedding guests from Mangalore Airport (IXE)?",
        answer:
          "Yes. Share your guests' flight timings and hotel addresses on WhatsApp and we will coordinate airport pickups directly.",
      },
      {
        question: "How far in advance should we book wedding vehicles?",
        answer:
          "During busy Mangalore wedding months, booking 2 to 4 weeks ahead is helpful — especially if you need multiple Innova Crystas or buses. Last-minute requests are also welcome subject to availability.",
      },
    ],
    relatedHeading: "Related Fleet & Event Pages",
    relatedLinks: [
      {
        title: "Mini Bus & Bus Hire",
        description: "22, 25, 33 and 49-seat guest transport in Mangalore.",
        href: "/mini-bus-hire-mangalore",
      },
      {
        title: "Innova & Innova Crysta Cabs",
        description: "Comfortable 6/7-seater cars for wedding families.",
        href: "/innova-cab-mangalore",
      },
      {
        title: "Mangalore Airport Taxi (IXE)",
        description: "Airport pickups for arriving wedding guests.",
        href: "/airport-taxi-mangalore",
      },
      {
        title: "Contact TSM Travels",
        description: "Visit our Hampankatta office or call +91 8861505754.",
        href: "/contact",
      },
    ],
  },
} satisfies Record<string, LandingPageContent>;
