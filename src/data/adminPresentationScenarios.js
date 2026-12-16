export const adminScenarios = [
  {
    id: "scenario-permit",
    title: "1. Residential Permit Hunt (The '7-Click Friction')",
    persona: "Homeowner on 72nd Street",
    userQuery: "Do I need a permit to build a 6-foot fence in West Allis and how much does it cost?",
    traditionalFriction: {
      clicks: "7 - 9 clicks",
      time: "4.5 minutes",
      steps: [
        "Navigate to westalliswi.gov homepage",
        "Hover on Departments -> Building Inspection",
        "Click on Applications & Forms",
        "Download 24-page PDF Municipal Code Chapter 12",
        "Locate Fence Section 12.18 for residential height limits",
        "Search separate Fee Schedule PDF for dollar amount",
        "Resident gets frustrated and calls City Hall (414) 302-8400"
      ],
      result: "High staff call volume, resident confusion, delayed project start."
    },
    wxoSolution: {
      clicks: "1 query / 0 clicks to answer",
      time: "Under 3 seconds",
      benefits: [
        "Immediate plain-English answer: Yes, $45 flat fee.",
        "Highlights 6-foot rear/side yard maximum height rule.",
        "Instant link directly to the online digital permit application.",
        "Reduces Building Inspection phone calls by an estimated 48%."
      ]
    },
    targetPage: "permits",
    targetAnchor: "fence-permit"
  },
  {
    id: "scenario-trash",
    title: "2. New Resident: Garbage & Drop-Off Site Rules",
    persona: "New Homeowner in District 3",
    userQuery: "What day is my garbage and recycling picked up, and can I drop off an old mattress at the dump?",
    traditionalFriction: {
      clicks: "6 clicks",
      time: "3.8 minutes",
      steps: [
        "Find Public Works department tab",
        "Click Garbage & Recycling sub-menu",
        "Open complex color-coded PDF street map",
        "Try to determine Week A vs Week B recycling rotation",
        "Look for separate Drop-Off Site hours & bulk item rules page"
      ],
      result: "Residents place wrong items on curbs, causing missed collections and complaints."
    },
    wxoSolution: {
      clicks: "1 natural language prompt",
      time: "Instant answer",
      benefits: [
        "Shows exact collection schedule by quadrant & recycling cycle.",
        "Clarifies up to 3 non-appliance bulk items are 100% FREE at curb.",
        "Provides 6300 W. McGeoch Ave drop-off site hours and ID requirements.",
        "Direct calendar export / text notification signup."
      ]
    },
    targetPage: "waste",
    targetAnchor: "lookup"
  },
  {
    id: "scenario-parking",
    title: "3. Overnight Parking & Winter Snow Emergency",
    persona: "Visiting Resident / Overnight Guest",
    userQuery: "How do I get an overnight parking pass for tonight and what are the alternate side rules?",
    traditionalFriction: {
      clicks: "5 clicks",
      time: "3.2 minutes",
      steps: [
        "Search website for 'parking'",
        "Read dense municipal ordinance on 2 AM - 6 AM street rules",
        "Attempt to find online permission form vs paid permit portal",
        "Unclear on whether tonight is even or odd side parking"
      ],
      result: "Residents and visitors receive unexpected $25 citations, generating court appeals."
    },
    wxoSolution: {
      clicks: "1 prompt",
      time: "Instant guidance",
      benefits: [
        "Explains 2 AM - 6 AM restriction clearly.",
        "Informs user of their 3 FREE monthly temporary call-in passes.",
        "Clearly calculates alternate side parking rule for the current date.",
        "Direct link to request free pass or purchase $20 monthly permit."
      ]
    },
    targetPage: "parking",
    targetAnchor: "overnight-form"
  },
  {
    id: "scenario-311",
    title: "4. Fix-It Stallis: 311 Citizen Problem Reporting",
    persona: "Commuter & Resident",
    userQuery: "Report a deep pothole near 84th and Greenfield Avenue",
    traditionalFriction: {
      clicks: "4 clicks",
      time: "3.0 minutes",
      steps: [
        "Search for Public Works phone number or generic contact form",
        "Fill out unstructured contact form with no ticket tracking",
        "Resident has no idea if the issue was received or when it will be fixed"
      ],
      result: "Duplicate reports sent to multiple departments; low constituent visibility."
    },
    wxoSolution: {
      clicks: "Conversational intake",
      time: "20 seconds",
      benefits: [
        "Watsonx Orchestrate categorizes issue as 'DPW - Street Pothole Repair'.",
        "Generates automated municipal tracking ID (e.g. #WA-311-8842).",
        "Sets 24-48 hour resolution expectation.",
        "Direct integration into DPW maintenance queue."
      ]
    },
    targetPage: "fixit",
    targetAnchor: "report-form"
  }
];

export const roiMetrics = [
  {
    metric: "42% Reduction",
    label: "Routine Phone Calls to City Hall",
    description: "Frees administrative and inspection staff from answering repetitive questions about hours, fees, and collection days."
  },
  {
    metric: "88% Faster",
    label: "Information Retrieval Time",
    description: "Average time to find permit requirements and municipal services drops from 4.5 minutes to under 25 seconds."
  },
  {
    metric: "24 / 7 / 365",
    label: "Multilingual Constituent Access",
    description: "Residents can access municipal guidance after hours, on weekends, and in multiple languages without waiting for City Hall to open."
  },
  {
    metric: "100% Consistent",
    label: "Accurate Municipal Policy Guidance",
    description: "Grounds responses exclusively in official West Allis ordinances, eliminating outdated or conflicting departmental information."
  }
];
