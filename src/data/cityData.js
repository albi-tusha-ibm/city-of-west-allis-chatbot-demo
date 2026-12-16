export const cityInfo = {
  name: "City of West Allis",
  state: "Wisconsin",
  tagline: "All In West Allis • That's Why It's Stallis",
  address: "7525 W. Greenfield Ave, West Allis, WI 53214",
  phone: "(414) 302-8200",
  emergencyPhone: "911",
  nonEmergencyPolice: "(414) 302-8000",
  dpwDispatch: "(414) 302-8888",
  hours: "Monday - Friday: 8:00 AM - 5:00 PM",
  population: "59,850",
  county: "Milwaukee County",
  mayor: {
    name: "Dan Devine",
    title: "Mayor",
    email: "mayor@westalliswi.gov",
    phone: "(414) 302-8290",
    term: "2008 - Present",
    bio: "Serving his 5th term as Mayor of West Allis, Dan Devine is focused on community revitalization, business growth, pedestrian safety, and neighborhood pride."
  },
  administrator: {
    title: "City Administrator",
    phone: "(414) 302-8294",
    email: "administrator@westalliswi.gov",
    office: "City Hall Room 204",
    responsibilities: "Oversees day-to-day municipal operations, budget preparation, council policy implementation, and departmental coordination."
  }
};

export const departments = [
  {
    id: "administration",
    name: "Administration & Mayor's Office",
    shortName: "Administration",
    icon: "Building2",
    head: "Dan Devine (Mayor) & City Administrator",
    phone: "(414) 302-8290",
    email: "administration@westalliswi.gov",
    location: "City Hall, 1st & 2nd Floor",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM",
    description: "Leads executive management, city council agenda coordination, public communications, and intergovernmental relations.",
    services: [
      "Mayor's Constituent Inquiries",
      "Executive Directives & Policies",
      "Media Relations & Press Releases",
      "Strategic Planning & Performance Management"
    ]
  },
  {
    id: "city-clerk",
    name: "City Clerk's Office & Elections",
    shortName: "City Clerk",
    icon: "Vote",
    head: "City Clerk Division",
    phone: "(414) 302-8200",
    email: "clerk@westalliswi.gov",
    location: "City Hall, Room 100",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM",
    description: "Administers municipal elections, voter registration, liquor & bartender licenses, Common Council records, and Open Records requests.",
    services: [
      "Voter Registration & Absentee Ballots",
      "Open Records (FOIA) Requests",
      "Liquor, Beverage & Bartender Licenses",
      "Special Event & Street Vendor Permits",
      "Common Council Agendas, Minutes & Ordinances"
    ]
  },
  {
    id: "building-inspection",
    name: "Building Inspection & Neighborhood Services",
    shortName: "Building Inspection",
    icon: "Hammer",
    head: "Chief Building Inspector",
    phone: "(414) 302-8400",
    email: "buildinginspection@westalliswi.gov",
    location: "City Hall, Room 112",
    hours: "Mon - Fri: 8:00 AM - 4:30 PM",
    description: "Issues residential & commercial construction permits, inspects code compliance, regulates zoning, and enforces property maintenance standards.",
    services: [
      "Building, Electrical, Plumbing & HVAC Permits",
      "Fence, Deck, Driveway & Garage Permits",
      "Occupancy Certificates & Sign Permits",
      "Property Maintenance Code Enforcement",
      "Rental Property Inspections"
    ]
  },
  {
    id: "public-works",
    name: "Department of Public Works (DPW)",
    shortName: "Public Works (DPW)",
    icon: "Truck",
    head: "Director of Public Works",
    phone: "(414) 302-8888",
    email: "dpw@westalliswi.gov",
    location: "Municipal Service Center, 6300 W. McGeoch Ave",
    hours: "Mon - Fri: 7:00 AM - 3:30 PM",
    description: "Maintains 210 miles of city streets, oversees curbside garbage & recycling, manages the municipal drop-off center, plows snow, and cares for forestry.",
    services: [
      "Weekly Curbside Garbage & Recycling Collection",
      "Municipal Drop-Off Center (Dump Site) Operations",
      "Snow Plowing & Salting Operations",
      "Street Repair, Pothole Patching & Paving",
      "City Tree Trimming, Planting & Storm Cleanup",
      "Bulk Item & Appliance Special Pickups"
    ]
  },
  {
    id: "water-utility",
    name: "West Allis Water Utility",
    shortName: "Water Utility",
    icon: "Droplets",
    head: "Water Utility Superintendent",
    phone: "(414) 302-8245",
    email: "water@westalliswi.gov",
    location: "City Hall, Room 105",
    hours: "Mon - Fri: 8:00 AM - 4:30 PM",
    description: "Delivers safe, reliable municipal drinking water, maintains water mains and hydrants, reads smart meters, and manages billing.",
    services: [
      "Quarterly Water & Sewer Utility Billing",
      "Online Autopay & Electronic Invoicing",
      "Lead Water Service Lateral Replacement Program",
      "Water Main Leak Repair & Hydrant Maintenance",
      "High Water Bill Leak Investigations"
    ]
  },
  {
    id: "police",
    name: "West Allis Police Department",
    shortName: "Police Department",
    icon: "Shield",
    head: "Chief of Police",
    phone: "Emergency: 911 | Non-Emergency: (414) 302-8000",
    email: "police@westalliswi.gov",
    location: "Police Headquarters, 11301 W. Lincoln Ave",
    hours: "Open 24/7 / Lobby: Mon - Fri 8:00 AM - 5:00 PM",
    description: "Provides 24/7 community policing, criminal investigations, traffic enforcement, K-9 units, and crime prevention programs.",
    services: [
      "Emergency 911 Response & Patrol",
      "Open Records & Incident Police Reports",
      "Overnight Parking Permissions & Enforcement",
      "Community Outreach & Neighborhood Watch",
      "Citizen Police Academy & Youth Programs"
    ]
  },
  {
    id: "fire-ems",
    name: "West Allis Fire Department (WAFD)",
    shortName: "Fire & EMS",
    icon: "Flame",
    head: "Fire Chief",
    phone: "Emergency: 911 | Admin: (414) 302-8900",
    email: "fire@westalliswi.gov",
    location: "Fire Headquarters Station 1, 7332 W. National Ave",
    hours: "Emergency 24/7 | Admin Mon - Fri 8:00 AM - 4:30 PM",
    description: "CFAI accredited agency delivering fire suppression, paramedic advanced life support (ALS), fire prevention, and hazardous materials response.",
    services: [
      "24/7 Paramedic Emergency Medical Response",
      "Fire Suppression & Rescue Operations",
      "Free Smoke & Carbon Monoxide Detector Installation",
      "Commercial Fire Safety Inspections",
      "CPR & First Aid Community Training"
    ]
  },
  {
    id: "health",
    name: "West Allis Health Department",
    shortName: "Health Department",
    icon: "HeartPulse",
    head: "Health Commissioner",
    phone: "(414) 302-8600",
    email: "health@westalliswi.gov",
    location: "7120 W. National Ave",
    hours: "Mon - Fri: 8:00 AM - 4:30 PM",
    description: "Promotes community wellness, immunizations, maternal-child health, environmental health inspections for food establishments, and lead prevention.",
    services: [
      "Childhood & Adult Immunization Clinics",
      "Restaurant & Food Establishment Licensing & Inspections",
      "Childhood Lead Screening & Home Abatement Grants",
      "Community Wellness Screening & Mental Health Resources",
      "Public Health Nursing Home Visits"
    ]
  },
  {
    id: "finance-treasury",
    name: "Finance Department & City Treasurer",
    shortName: "Finance & Tax",
    icon: "CreditCard",
    head: "Comptroller / Treasurer",
    phone: "(414) 302-8250",
    email: "treasurer@westalliswi.gov",
    location: "City Hall, Room 102",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM",
    description: "Manages property tax billing, municipal accounting, financial reporting, debt issuance, and cashier payments for all city fees.",
    services: [
      "Real Estate & Personal Property Tax Collections",
      "Tax Installment Payment Plans",
      "Parking Ticket & Citation Cashier Services",
      "Dog & Cat License Renewals",
      "Annual City Budget & Audit Reports"
    ]
  },
  {
    id: "assessor",
    name: "City Assessor's Office",
    shortName: "Assessor",
    icon: "Home",
    head: "City Assessor",
    phone: "(414) 302-8220",
    email: "assessor@westalliswi.gov",
    location: "City Hall, Room 114",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM",
    description: "Equitably assesses fair market values for all residential, commercial, and manufacturing real estate in West Allis.",
    services: [
      "Property Assessment Roll & Lookup",
      "Open Book Assessment Reviews",
      "Board of Review Objection Filing",
      "Property Lot Dimensions & Sales History"
    ]
  },
  {
    id: "planning-development",
    name: "Planning & Economic Development",
    shortName: "Planning & Zoning",
    icon: "Compass",
    head: "Director of Development",
    phone: "(414) 302-8360",
    email: "development@westalliswi.gov",
    location: "City Hall, Room 201",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM",
    description: "Drives commercial revitalization, site selection, business grants, facade improvement loans, comprehensive master planning, and zoning reviews.",
    services: [
      "Business Site Selection & Relocation Assistance",
      "Facade & Small Business Improvement Grants",
      "Plan Commission Applications & Rezoning",
      "Historic Preservation & Tax Incremental Financing (TIF)",
      "Downtown West Allis Main Street Program"
    ]
  },
  {
    id: "library",
    name: "West Allis Public Library",
    shortName: "Public Library",
    icon: "BookOpen",
    head: "Library Director",
    phone: "(414) 302-8500",
    email: "library@westalliswi.gov",
    location: "7421 W. National Ave",
    hours: "Mon - Thu: 9 AM - 8 PM | Fri - Sat: 9 AM - 5 PM",
    description: "Offers 150,000+ books, digital media, Wi-Fi, computer labs, meeting rooms, youth reading programs, and cultural events.",
    services: [
      "Library Card Registration & Digital Lending (Libby/Hoopla)",
      "Public Computers, High-Speed Wi-Fi & Wireless Printing",
      "Children's Storytimes & STEM Maker Programs",
      "Meeting Room & Quiet Study Room Bookings",
      "Genealogy & Local History Archives"
    ]
  },
  {
    id: "municipal-court",
    name: "West Allis Municipal Court",
    shortName: "Municipal Court",
    icon: "Scale",
    head: "Municipal Judge & Court Clerk",
    phone: "(414) 302-8181",
    email: "court@westalliswi.gov",
    location: "11301 W. Lincoln Ave",
    hours: "Mon - Fri: 8:00 AM - 4:00 PM",
    description: "Adjudicates municipal ordinance violations, traffic citations, parking appeals, and juvenile municipal offenses.",
    services: [
      "Citation Court Date Information & Rescheduling",
      "Online & Phone Fine Payments",
      "Plea Submissions (Guilty, Not Guilty, No Contest)",
      "Payment Extensions & Community Service Inquiries"
    ]
  },
  {
    id: "it-gis",
    name: "Information Technology & GIS",
    shortName: "IT & Maps",
    icon: "MapPin",
    head: "Chief Information Officer",
    phone: "(414) 302-8230",
    email: "it@westalliswi.gov",
    location: "City Hall, Lower Level",
    hours: "Mon - Fri: 8:00 AM - 5:00 PM",
    description: "Powers municipal digital infrastructure, cybersecurity, public Wi-Fi, and interactive GIS parcel & zoning mapping.",
    services: [
      "Interactive West Allis Parcel Map & GIS Viewer",
      "Garbage Route & Polling Place Map Applications",
      "Open Data Portal & Digital Services"
    ]
  }
];

export const commonCouncilDistricts = [
  {
    district: 1,
    name: "District 1 (Northeast)",
    boundaries: "North of Greenfield Ave, East of 76th St to City Limits",
    alderpersons: [
      { name: "Vincent Vitale", email: "vvitale@westalliswi.gov", phone: "(414) 545-1234" },
      { name: "Thomas Nardelli", email: "tnardelli@westalliswi.gov", phone: "(414) 545-5678" }
    ]
  },
  {
    district: 2,
    name: "District 2 (Northwest)",
    boundaries: "North of Lincoln Ave, West of 76th St to 124th St",
    alderpersons: [
      { name: "Angelito Tenorio", email: "atenorio@westalliswi.gov", phone: "(414) 302-8290" },
      { name: "Dan Radtke", email: "dradtke@westalliswi.gov", phone: "(414) 321-4321" }
    ]
  },
  {
    district: 3,
    name: "District 3 (Central)",
    boundaries: "Between Greenfield Ave & Lincoln Ave, 60th St to 108th St",
    alderpersons: [
      { name: "Danya Littlefield", email: "dlittlefield@westalliswi.gov", phone: "(414) 476-8899" },
      { name: "Michael Czaplewski", email: "mczaplewski@westalliswi.gov", phone: "(414) 541-2233" }
    ]
  },
  {
    district: 4,
    name: "District 4 (Southwest)",
    boundaries: "South of Lincoln Ave, West of 84th St to 124th St",
    alderpersons: [
      { name: "Kevin Haass", email: "khaass@westalliswi.gov", phone: "(414) 327-1122" },
      { name: "Marcie Ertl", email: "mertl@westalliswi.gov", phone: "(414) 328-9900" }
    ]
  },
  {
    district: 5,
    name: "District 5 (Southeast)",
    boundaries: "South of Lincoln Ave, East of 84th St to City Limits",
    alderpersons: [
      { name: "Rosalie Reinke", email: "rreinke@westalliswi.gov", phone: "(414) 543-7788" },
      { name: "Dominic Busalacchi", email: "dbusalacchi@westalliswi.gov", phone: "(414) 546-3344" }
    ]
  }
];

export const permitTypes = [
  {
    id: "residential-building",
    name: "Residential Building & Remodeling Permit",
    category: "Building",
    fee: "$75 base + $0.25/sq ft",
    timeline: "3 - 5 Business Days",
    requiredFor: "Additions, structural alterations, finishing basements, new decks, egress windows",
    documentsNeeded: "2 sets of scaled architectural plans, site survey map, contractor license",
    onlineAvailable: true
  },
  {
    id: "fence-permit",
    name: "Residential Fence Permit",
    category: "Zoning & Exterior",
    fee: "$45 flat fee",
    timeline: "1 - 2 Business Days (Instant online approval eligible)",
    requiredFor: "Any new fence or replacement fence over 3 feet tall",
    documentsNeeded: "Plat of survey showing fence location, height specifications (max 6ft in rear/side)",
    onlineAvailable: true
  },
  {
    id: "electrical-permit",
    name: "Electrical Installation Permit",
    category: "Trade",
    fee: "$60 base + fixture fees",
    timeline: "1 - 2 Business Days",
    requiredFor: "Service upgrades (100A to 200A), new subpanels, solar installations, EV charger circuits",
    documentsNeeded: "Licensed Master Electrician credentials, load calculation sheet",
    onlineAvailable: true
  },
  {
    id: "plumbing-permit",
    name: "Plumbing & Water Service Permit",
    category: "Trade",
    fee: "$55 base + fixture fees",
    timeline: "1 - 2 Business Days",
    requiredFor: "Water heater replacement, lead lateral replacement, new bathroom plumbing",
    documentsNeeded: "Licensed Master Plumber credentials",
    onlineAvailable: true
  },
  {
    id: "dumpster-pod",
    name: "Street Dumpster or POD Container Permit",
    category: "Public Works",
    fee: "$30 for up to 14 days",
    timeline: "Same Day Approval",
    requiredFor: "Placing a roll-off dumpster or portable storage container on city streets",
    documentsNeeded: "Certificate of insurance from dumpster company, exact street placement plan",
    onlineAvailable: true
  },
  {
    id: "pet-license",
    name: "Annual Dog & Cat License",
    category: "Clerk & Treasury",
    fee: "$12 spayed/neutered | $24 intact",
    timeline: "Immediate / Mail tag in 3 days",
    requiredFor: "All dogs and cats 5 months of age or older residing in West Allis",
    documentsNeeded: "Current Rabies vaccination certificate signed by a licensed veterinarian",
    onlineAvailable: true
  },
  {
    id: "garage-sale",
    name: "Garage / Rummage Sale Permit",
    category: "Clerk",
    fee: "Free (Registration required)",
    timeline: "Immediate Online Confirmation",
    requiredFor: "Holding a rummage/yard sale (max 2 sales per calendar year per address)",
    documentsNeeded: "Property owner address, sale dates (max 3 consecutive days)",
    onlineAvailable: true
  },
  {
    id: "block-party",
    name: "Neighborhood Block Party Street Closure",
    category: "Clerk & Police",
    fee: "$25 application fee",
    timeline: "14 Days Prior to Event",
    requiredFor: "Temporary street barricade closure for neighborhood social events",
    documentsNeeded: "Petition signed by 75% of affected street residents, barricade delivery request",
    onlineAvailable: true
  }
];

export const wasteScheduleData = {
  dropOffSite: {
    address: "Municipal Service Center, 6300 W. McGeoch Ave, West Allis, WI",
    phone: "(414) 302-8888",
    hours: "Tuesday - Friday: 7:30 AM - 3:00 PM | Saturday: 8:00 AM - 3:30 PM (Closed Sun-Mon & Holidays)",
    requirements: "Valid Wisconsin Driver's License or utility bill showing West Allis residency is strictly required.",
    acceptedFree: [
      "Cardboard, paper, metal cans, glass, plastic containers #1-#7",
      "Electronics: TVs, computers, monitors, printers (free for residents)",
      "Motor oil, antifreeze, lead-acid car batteries",
      "Yard waste: grass clippings, leaves, garden debris",
      "Scrap metal, bicycles, lawn mowers (fluids drained)",
      "Tree branches under 6 inches diameter"
    ],
    feesApply: [
      "Tires: $5 per passenger car tire ($10 on rim)",
      "Freon Appliances (refrigerators, freezers, A/C units, dehumidifiers): $20 sticker required",
      "Construction Demolition Debris: $30 per cubic yard (max 2 cubic yards per visit)"
    ]
  },
  curbsideRules: {
    garbageCart: "Green Cart (or Grey) - Collected EVERY week on your designated day. Place at curb by 6:00 AM.",
    recyclingCart: "Blue Cart - Collected EVERY OTHER week (A-Week or B-Week cycle). No plastic bags in recycling!",
    bulkPickup: "Up to 3 large non-appliance items (sofas, mattresses, tables) may be placed at curb on regular garbage day for FREE. Max 3 items per collection.",
    appliancePickup: "Freon appliances require a $20 sticker purchased from City Hall or online before curbside pickup.",
    cartReplacement: "Damaged cart wheels or lids repaired for free by DPW. Call (414) 302-8888."
  },
  collectionDays: [
    { day: "Monday", area: "North of Greenfield Ave, West of 84th St to 124th St", recycleWeek: "Week A" },
    { day: "Tuesday", area: "North of Greenfield Ave, East of 84th St to City Limits", recycleWeek: "Week B" },
    { day: "Wednesday", area: "Greenfield Ave to Lincoln Ave, 60th St to 108th St", recycleWeek: "Week A" },
    { day: "Thursday", area: "South of Lincoln Ave, West of 84th St to 124th St", recycleWeek: "Week B" },
    { day: "Friday", area: "South of Lincoln Ave, East of 84th St to City Limits", recycleWeek: "Week A" }
  ]
};

export const parkingRules = {
  overnight: {
    rule: "Overnight street parking is strictly prohibited between 2:00 AM and 6:00 AM on all city streets without a valid permit or temporary permission.",
    permits: {
      monthly: "$20.00 / month",
      quarterly: "$50.00 / calendar quarter",
      annual: "$180.00 / year"
    },
    freeTemporaryPasses: "Residents are allowed up to 3 FREE overnight call-in permissions per vehicle per month. Request online or via WXO Chatbot.",
    alternateSide: "On even-numbered calendar dates (before midnight), park on the EVEN addressed side of the street. On odd dates, park on the ODD side."
  },
  snowEmergency: {
    trigger: "Declared by Director of Public Works when snow accumulation reaches 3+ inches.",
    rules: "NO parking on emergency snow routes. On non-arterial residential streets, strict alternate side parking applies from 10:00 PM to 6:00 AM.",
    towing: "Vehicles obstructing snow plows are subject to immediate $50 citation plus $125 towing fee."
  },
  citations: {
    commonFines: [
      { violation: "Overnight Parking Without Permit (2 AM - 6 AM)", fine: "$25.00" },
      { violation: "Alternate Side Parking Violation", fine: "$25.00" },
      { violation: "Parked in Snow Emergency Route", fine: "$50.00" },
      { violation: "Parked Within 10 Feet of Fire Hydrant", fine: "$35.00" },
      { violation: "Expired Meter / Overtime Parking", fine: "$20.00" },
      { violation: "Handicapped Space Without Valid Placard", fine: "$150.00" }
    ],
    appealWindow: "Must be submitted within 14 calendar days of citation issuance online or at Municipal Court."
  }
};

export const upcomingEvents = [
  {
    id: "farmers-market",
    title: "West Allis Farmers Market",
    date: "Tuesdays, Thursdays & Saturdays",
    time: "12:00 PM - 6:00 PM (Sat 1:00 PM - 6:00 PM)",
    location: "6501 W. National Ave",
    category: "Community",
    description: "The oldest and largest open-air farmers market in Southeast Wisconsin featuring 50+ local growers, farm-fresh produce, meats, flowers, and artisan cheeses."
  },
  {
    id: "council-meeting",
    title: "Common Council Legislative Meeting",
    date: "1st & 3rd Tuesday of Each Month",
    time: "7:00 PM - 9:30 PM",
    location: "Common Council Chambers, City Hall (Room 100) & YouTube Live",
    category: "Government",
    description: "Regular public meeting of Mayor Dan Devine and the 10 Alderpersons. Public comment period begins at 7:00 PM."
  },
  {
    id: "food-truck-friday",
    title: "West Allis Food Truck Friday",
    date: "Select Fridays (May - October)",
    time: "5:00 PM - 8:30 PM",
    location: "Farmers Market Pavilion, 6501 W. National Ave",
    category: "Food & Entertainment",
    description: "Featuring 15+ top Milwaukee food trucks, craft beer tent, live local acoustic music, and family lawn games."
  },
  {
    id: "electronics-recycle-day",
    title: "Community Electronics & Shredding Day",
    date: "Saturday, April 18, 2026",
    time: "8:00 AM - 1:00 PM",
    location: "Municipal Drop-Off Site, 6300 W. McGeoch Ave",
    category: "Public Works",
    description: "Free on-site confidential document shredding (up to 3 boxes) and electronic recycling for all West Allis households."
  },
  {
    id: "library-stem",
    title: "Kids STEM Maker Workshop",
    date: "Every Wednesday",
    time: "4:00 PM - 5:30 PM",
    location: "West Allis Public Library Youth Room, 7421 W. National Ave",
    category: "Library",
    description: "Hands-on robotics, 3D printing introduction, and coding challenges for ages 7-14. Free admission."
  }
];

export const publicRecordsData = {
  foiaRequest: {
    description: "Under Wisconsin Public Records Law (Wis. Stat. §§ 19.31 - 19.39), all persons are entitled to access public municipal records.",
    turnaround: "10 Business Days (Standard statutory timeline)",
    fees: "$0.15 per paper copy; Electronic PDF copies are provided 100% FREE of charge.",
    custodian: "City Clerk's Office, City Hall Room 100"
  },
  elections: {
    nextElection: "Spring General Election - Tuesday, April 7, 2026",
    pollingHours: "7:00 AM - 8:00 PM",
    voterId: "Wisconsin photo ID is required to vote (Driver's License, State ID, Military ID, or Passport).",
    pollingPlaces: [
      { ward: "Wards 1, 2, 3, 4", place: "West Allis City Hall, 7525 W. Greenfield Ave" },
      { ward: "Wards 5, 6, 7, 8", place: "Frank Lloyd Wright Intermediate School, 9501 W. Cleveland Ave" },
      { ward: "Wards 9, 10, 11, 12", place: "West Allis Public Library, 7421 W. National Ave" },
      { ward: "Wards 13, 14, 15, 16", place: "Nathan Hale High School Fieldhouse, 11601 W. Lincoln Ave" },
      { ward: "Wards 17, 18, 19, 20", place: "West Milwaukee / West Allis Community Center, 2410 S. 73rd St" }
    ]
  }
};
