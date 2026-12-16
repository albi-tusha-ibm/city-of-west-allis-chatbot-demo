import { cityInfo, departments, permitTypes, wasteScheduleData, parkingRules, upcomingEvents, commonCouncilDistricts, publicRecordsData } from './cityData';

export const wxoQuickPrompts = [
  "When is my garbage and recycling pickup day?",
  "How do I get an overnight parking permit?",
  "Do I need a permit to build a fence in West Allis?",
  "Pay my water utility bill online",
  "Report a pothole or streetlight outage",
  "Who is my alderperson on the Common Council?",
  "What are the City Dump and Drop-Off hours?",
  "How do I request public records (FOIA)?"
];

export const wxoSkills = [
  {
    id: "municipal-navigation",
    name: "Municipal Deep Navigator",
    badge: "WXO Core Skill",
    description: "Semantic routing and deep-linking to municipal pages, departments, and forms"
  },
  {
    id: "waste-schedule-lookup",
    name: "DPW Waste & Recycling Route Engine",
    badge: "DPW Skill",
    description: "Real-time street & quadrant lookup for curbside collection & drop-off guidelines"
  },
  {
    id: "permit-eligibility-wizard",
    name: "Building & Licensing Wizard",
    badge: "Building Inspection Skill",
    description: "Determines permit requirements, calculates fee estimates, and prepares applications"
  },
  {
    id: "payments-citations",
    name: "Treasury & Payments Gateway",
    badge: "Finance Skill",
    description: "Guides water utility, property tax, and parking citation payments"
  },
  {
    id: "fixit-311-ticket",
    name: "Fix-It Stallis (311) Request Dispatcher",
    badge: "Public Works 311 Skill",
    description: "Creates and tracks municipal service tickets for potholes, streetlights, and repairs"
  },
  {
    id: "civic-records-elections",
    name: "Elections & Council Finder",
    badge: "City Clerk Skill",
    description: "Identifies aldermanic districts, polling places, and Open Records requests"
  }
];

export function queryWxoKnowledge(userQuery) {
  const query = userQuery.toLowerCase().trim();

  // 1. GARBAGE, RECYCLING, DUMP, DROP OFF, TRASH
  if (
    query.includes("trash") ||
    query.includes("garbage") ||
    query.includes("recycl") ||
    query.includes("dump") ||
    query.includes("drop off") ||
    query.includes("bulk") ||
    query.includes("leaf") ||
    query.includes("brush") ||
    query.includes("yard waste") ||
    query.includes("appliance") ||
    query.includes("cart")
  ) {
    let specificInfo = "";
    if (query.includes("dump") || query.includes("drop off") || query.includes("hours") || query.includes("where")) {
      specificInfo = `**Municipal Drop-Off Site (City Dump):**\n📍 **Location:** 6300 W. McGeoch Ave\n🕒 **Hours:** Tuesday - Friday: 7:30 AM - 3:00 PM | Saturday: 8:00 AM - 3:30 PM (Closed Sun & Mon)\n🪪 **Requirement:** Proof of West Allis residency (Driver's License or utility bill).\n♻️ **Free items:** Cardboard, scrap metal, yard waste, motor oil, and household electronics.\n💵 **Fees:** $20 sticker for Freon appliances (fridges/AC), $5 per passenger car tire.`;
    } else if (query.includes("bulk") || query.includes("couch") || query.includes("mattress") || query.includes("furniture")) {
      specificInfo = `**Curbside Bulk Item Collection:**\n• You may place up to **3 large non-appliance items** (sofas, mattresses, dressers) at your curb on your regular weekly garbage collection day for **FREE**.\n• Appliances containing Freon (refrigerators, freezers, dehumidifiers) require a **$20 appliance sticker** purchased online or at City Hall before pickup.`;
    } else {
      specificInfo = `**Curbside Collection Overview:**\n• **Green Cart (Garbage):** Collected EVERY week on your designated collection day.\n• **Blue Cart (Recycling):** Collected EVERY OTHER week (Week A or Week B cycle).\n• **Time:** Set carts out by 6:00 AM on collection morning. Place 3 feet apart with arrows facing the street.`;
    }

    return {
      skillUsed: "DPW Waste & Recycling Route Engine",
      skillId: "waste-schedule-lookup",
      confidence: 0.98,
      text: `Here is the official garbage, recycling, and drop-off information for the City of West Allis:\n\n${specificInfo}`,
      cardType: "waste-schedule",
      data: wasteScheduleData,
      navigation: {
        page: "waste",
        title: "Go to Garbage, Recycling & Drop-Off Portal",
        anchor: "lookup"
      },
      suggestions: [
        "What are the drop-off center hours?",
        "How do I dispose of a mattress or couch?",
        "Buy or replace a broken garbage cart"
      ]
    };
  }

  // 2. PERMITS, BUILDING, FENCE, DECK, ELECTRICAL, PLUMBING, REMODELING
  if (
    query.includes("permit") ||
    query.includes("license") ||
    query.includes("fence") ||
    query.includes("deck") ||
    query.includes("remodel") ||
    query.includes("roof") ||
    query.includes("electrical") ||
    query.includes("plumbing") ||
    query.includes("dumpster") ||
    query.includes("pet license") ||
    query.includes("dog") ||
    query.includes("cat") ||
    query.includes("garage sale") ||
    query.includes("rummage")
  ) {
    let matchedPermit = null;
    if (query.includes("fence")) matchedPermit = permitTypes.find(p => p.id === "fence-permit");
    else if (query.includes("dog") || query.includes("cat") || query.includes("pet")) matchedPermit = permitTypes.find(p => p.id === "pet-license");
    else if (query.includes("dumpster") || query.includes("pod")) matchedPermit = permitTypes.find(p => p.id === "dumpster-pod");
    else if (query.includes("electrical") || query.includes("panel") || query.includes("ev")) matchedPermit = permitTypes.find(p => p.id === "electrical-permit");
    else if (query.includes("plumbing") || query.includes("water heater") || query.includes("lateral")) matchedPermit = permitTypes.find(p => p.id === "plumbing-permit");
    else if (query.includes("garage sale") || query.includes("rummage")) matchedPermit = permitTypes.find(p => p.id === "garage-sale");
    else matchedPermit = permitTypes[0];

    return {
      skillUsed: "Building & Licensing Wizard",
      skillId: "permit-eligibility-wizard",
      confidence: 0.96,
      text: `I can help you determine what permits are required for your project in West Allis.\n\n**${matchedPermit.name}**\n• **Standard Fee:** ${matchedPermit.fee}\n• **Approval Timeline:** ${matchedPermit.timeline}\n• **When Required:** ${matchedPermit.requiredFor}\n• **Documentation Needed:** ${matchedPermit.documentsNeeded}`,
      cardType: "permit-details",
      data: matchedPermit,
      navigation: {
        page: "permits",
        title: "Open Interactive Permit Center & Apply Online",
        anchor: matchedPermit.id
      },
      suggestions: [
        "What are the fence height regulations in West Allis?",
        "How much does a dumpster street permit cost?",
        "How do I license my dog or cat?"
      ]
    };
  }

  // 3. PARKING, CITATION, OVERNIGHT, TICKET, SNOW EMERGENCY
  if (
    query.includes("park") ||
    query.includes("ticket") ||
    query.includes("citation") ||
    query.includes("overnight") ||
    query.includes("snow emergency") ||
    query.includes("alternate side") ||
    query.includes("towed")
  ) {
    let parkingText = "";
    if (query.includes("overnight") || query.includes("permission") || query.includes("pass")) {
      parkingText = `**Overnight Street Parking Rules (2:00 AM - 6:00 AM):**\n• Overnight parking on city streets requires a permit or temporary call-in permission.\n• **Rates:** $20/month, $50/calendar quarter, or $180/year.\n• **Free Monthly Passes:** Each vehicle is granted up to **3 FREE temporary overnight permissions per month**.\n• **Alternate Side Rule:** On even dates (before midnight), park on the even-addressed side of the street; on odd dates, park on the odd side.`;
    } else if (query.includes("ticket") || query.includes("citation") || query.includes("fine") || query.includes("pay")) {
      parkingText = `**Pay or Dispute a Parking Ticket:**\n• Parking tickets can be paid online with a credit/debit card, by mail, or at City Hall (Room 102).\n• Standard overnight parking violation is **$25.00**.\n• **Appeals:** Written appeals must be filed within **14 calendar days** of issuance through Municipal Court.`;
    } else if (query.includes("snow")) {
      parkingText = `**Winter Snow Emergency Regulations:**\n• When 3+ inches of snow falls, a Snow Emergency is declared by DPW.\n• **NO parking** allowed on designated Emergency Snow Routes.\n• On residential streets, strict alternate side parking applies between 10:00 PM and 6:00 AM.\n• Violators face a $50 fine plus $125 towing fee.`;
    } else {
      parkingText = `**West Allis Parking Services:**\n• Overnight Permits: $20/month or $50/quarter.\n• 3 Free overnight guest permissions per vehicle per month.\n• Citations can be paid or disputed online within 14 days.`;
    }

    return {
      skillUsed: "Treasury & Parking Navigation Gateway",
      skillId: "payments-citations",
      confidence: 0.97,
      text: `${parkingText}`,
      cardType: "parking-card",
      data: parkingRules,
      navigation: {
        page: "parking",
        title: "Go to Parking Portal & Request Overnight Permit",
        anchor: "overnight-form"
      },
      suggestions: [
        "Request a free temporary overnight parking pass",
        "Pay a parking citation online",
        "What are the alternate side parking rules tonight?"
      ]
    };
  }

  // 4. PAYMENTS, WATER BILL, TAXES, UTILITY
  if (
    query.includes("pay") ||
    query.includes("water bill") ||
    query.includes("utility") ||
    query.includes("tax") ||
    query.includes("property tax") ||
    query.includes("bill") ||
    query.includes("autopay")
  ) {
    return {
      skillUsed: "Treasury & Payments Gateway",
      skillId: "payments-citations",
      confidence: 0.99,
      text: `**City of West Allis Online Payments Hub:**\n\nYou can pay the following municipal services online 24/7:\n• 💧 **Water & Sewer Utility Bill:** Pay quarterly invoices, view usage history, or enroll in fee-free Autopay.\n• 🏠 **Property Taxes:** Pay current year real estate or personal property tax installments.\n• 🚗 **Parking Citations & Traffic Tickets:** Instant lookup by citation number or license plate.\n• 🐕 **Pet Licenses & Municipal Fees:** Renew pet tags or pay building inspection fees.`,
      cardType: "payment-hub",
      data: {
        waterPhone: "(414) 302-8245",
        taxPhone: "(414) 302-8250",
        methods: ["Visa, MasterCard, Discover, Amex", "Electronic ACH Bank Transfer (Free)", "In-Person Cashier at City Hall Room 102", "24/7 Exterior Drop Box at City Hall"]
      },
      navigation: {
        page: "payments",
        title: "Open Online Payments & Billing Portal",
        anchor: "water-payment"
      },
      suggestions: [
        "How do I sign up for water bill Autopay?",
        "When are property tax installment payments due?",
        "Why is my water bill unusually high?"
      ]
    };
  }

  // 5. REPORT PROBLEM / 311 / FIX-IT STALLIS / POTHOLE / STREETLIGHT / GRAFFITI
  if (
    query.includes("report") ||
    query.includes("pothole") ||
    query.includes("streetlight") ||
    query.includes("street light") ||
    query.includes("fix") ||
    query.includes("broken") ||
    query.includes("damage") ||
    query.includes("graffiti") ||
    query.includes("missed trash") ||
    query.includes("complaint") ||
    query.includes("311")
  ) {
    return {
      skillUsed: "Fix-It Stallis (311) Request Dispatcher",
      skillId: "fixit-311-ticket",
      confidence: 0.95,
      text: `**Fix-It Stallis • Report a Non-Emergency Concern:**\n\nI can directly dispatch your request to the Department of Public Works or Code Enforcement.\n\n• **Common Request Categories:** Pothole repairs, streetlight outages, missed garbage collection, damaged city trees, illegal dumping, or property maintenance code violations.\n• **Response Time:** Standard potholes and streetlights are inspected within **24 - 48 business hours**.\n\nYou can submit a report directly on this page or through our Fix-It Stallis tracker.`,
      cardType: "fixit-311",
      data: {
        hotline: "(414) 302-8888",
        onlinePortal: "Fix-It Stallis 311",
        avgResolution: "1.8 Business Days"
      },
      navigation: {
        page: "fixit",
        title: "Submit a 311 Service Request (Fix-It Stallis)",
        anchor: "report-form"
      },
      suggestions: [
        "Report a deep pothole on my street",
        "Report a burned-out streetlight",
        "Report a missed recycling collection"
      ]
    };
  }

  // 6. MAYOR, COUNCIL, ALDERPERSON, ELECTED OFFICIALS, ADMINISTRATOR
  if (
    query.includes("mayor") ||
    query.includes("council") ||
    query.includes("alderperson") ||
    query.includes("alderman") ||
    query.includes("dan devine") ||
    query.includes("administrator") ||
    query.includes("district") ||
    query.includes("meeting") ||
    query.includes("agenda")
  ) {
    return {
      skillUsed: "Elections & Council Finder",
      skillId: "civic-records-elections",
      confidence: 0.97,
      text: `**City of West Allis Leadership & Common Council:**\n\n• **Mayor:** Dan Devine | (414) 302-8290 | mayor@westalliswi.gov\n• **City Administrator:** Office of the City Administrator | (414) 302-8294 | administrator@westalliswi.gov\n• **Common Council:** 5 Aldermanic Districts represented by 10 Alderpersons (2 per district).\n• **Legislative Meetings:** 1st and 3rd Tuesday of every month at 7:00 PM in Common Council Chambers (City Hall Room 100) and broadcast live on YouTube.\n\nWould you like to look up your specific alderperson by district?`,
      cardType: "council-districts",
      data: commonCouncilDistricts,
      navigation: {
        page: "government",
        title: "View Common Council Directory & Agendas",
        anchor: "council-districts"
      },
      suggestions: [
        "Who represents District 1?",
        "How do I speak during public comment at a council meeting?",
        "When is the next Common Council meeting?"
      ]
    };
  }

  // 7. PUBLIC RECORDS, ELECTIONS, VOTING, POLLING PLACE, FOIA
  if (
    query.includes("vote") ||
    query.includes("election") ||
    query.includes("ballot") ||
    query.includes("polling") ||
    query.includes("record") ||
    query.includes("foia") ||
    query.includes("clerk") ||
    query.includes("register to vote")
  ) {
    return {
      skillUsed: "Elections & Council Finder",
      skillId: "civic-records-elections",
      confidence: 0.96,
      text: `**City Clerk's Office • Voting & Public Records:**\n\n• **Next Election:** ${publicRecordsData.elections.nextElection}\n• **Polling Hours:** 7:00 AM - 8:00 PM on Election Day\n• **Voter ID:** A valid Wisconsin Driver's License or state photo ID is required to cast a ballot.\n• **Public Records (FOIA):** Wisconsin Public Records requests are processed by the City Clerk within 10 business days. Electronic copies are 100% free.`,
      cardType: "records-election",
      data: publicRecordsData,
      navigation: {
        page: "records",
        title: "Visit Elections & Public Records Portal",
        anchor: "polling-lookup"
      },
      suggestions: [
        "Where is my polling place in West Allis?",
        "How do I request an absentee ballot?",
        "How do I submit an Open Records (FOIA) request?"
      ]
    };
  }

  // 8. EVENTS, FARMERS MARKET, LIBRARY, STATE FAIR
  if (
    query.includes("event") ||
    query.includes("farmers market") ||
    query.includes("food truck") ||
    query.includes("library") ||
    query.includes("fair") ||
    query.includes("calendar") ||
    query.includes("activities")
  ) {
    return {
      skillUsed: "Municipal Deep Navigator",
      skillId: "municipal-navigation",
      confidence: 0.94,
      text: `**Upcoming West Allis Community Events:**\n\n• 🍓 **West Allis Farmers Market:** 6501 W. National Ave (Open Tue/Thu 12-6 PM, Sat 1-6 PM).\n• 🚚 **Food Truck Fridays:** Select summer Fridays with 15+ food trucks, craft beer, and live music.\n• 📚 **Public Library Programs:** Storytimes, adult book clubs, and weekly youth STEM workshops at 7421 W. National Ave.`,
      cardType: "events-list",
      data: upcomingEvents,
      navigation: {
        page: "events",
        title: "Browse Full City Calendar & Events",
        anchor: "farmers-market"
      },
      suggestions: [
        "What are the West Allis Farmers Market hours?",
        "How do I get a West Allis Library Card?",
        "When is the next Food Truck Friday?"
      ]
    };
  }

  // 9. DEPARTMENT SEARCH OR GENERAL FALLBACK
  const matchingDept = departments.find(d =>
    d.name.toLowerCase().includes(query) ||
    d.shortName.toLowerCase().includes(query) ||
    d.services.some(s => s.toLowerCase().includes(query))
  );

  if (matchingDept) {
    return {
      skillUsed: "Municipal Deep Navigator",
      skillId: "municipal-navigation",
      confidence: 0.95,
      text: `**${matchingDept.name}**\n\n• 📍 **Location:** ${matchingDept.location}\n• 📞 **Phone:** ${matchingDept.phone}\n• ✉️ **Email:** ${matchingDept.email}\n• 🕒 **Hours:** ${matchingDept.hours}\n• **Summary:** ${matchingDept.description}\n\n**Primary Services:**\n${matchingDept.services.map(s => `• ${s}`).join("\n")}`,
      cardType: "department-card",
      data: matchingDept,
      navigation: {
        page: "departments",
        title: `View ${matchingDept.shortName} Department Page`,
        anchor: matchingDept.id
      },
      suggestions: [
        `Call ${matchingDept.shortName}`,
        "View all city departments",
        "Where is City Hall located?"
      ]
    };
  }

  // DEFAULT / COMPREHENSIVE NAVIGATOR FALLBACK
  return {
    skillUsed: "Municipal Deep Navigator",
    skillId: "municipal-navigation",
    confidence: 0.88,
    text: `I've analyzed your question against the **City of West Allis municipal knowledge base**.\n\nHere are the most common municipal resources and navigation destinations to help you find what you need immediately:\n\n• **Permits & Licenses:** Building, fence, dumpster, and pet licenses.\n• **Garbage & Recycling:** Pickup routes, drop-off site hours, and bulk item guidelines.\n• **Online Payments:** Water utility billing, parking citations, and property taxes.\n• **Fix-It Stallis (311):** Report potholes, streetlights, or missed collections.\n• **Government Directory:** Mayor Dan Devine, Common Council, and City Departments.`,
    cardType: "general-directory",
    data: { cityInfo, departmentsCount: departments.length },
    navigation: {
      page: "departments",
      title: "Browse Complete City Services Directory",
      anchor: "directory"
    },
    suggestions: [
      "When is garbage pickup?",
      "Do I need a fence permit?",
      "Pay water bill online",
      "Overnight parking rules"
    ]
  };
}
