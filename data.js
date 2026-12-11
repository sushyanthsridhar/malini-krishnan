// All site content lives here, so it can be edited without touching the layout code.

window.SKILLS = [
  { id: "negotiation", short: "Negotiation", name: "Negotiation & Deal-making", blurb: "Structures and closes multi-party agreements, from supplier contracts to strategic MOUs." },
  { id: "growth", short: "Revenue Growth", name: "Revenue Growth & Key Accounts", blurb: "Grows large portfolios and keeps high-value clients coming back, year after year." },
  { id: "launch", short: "Building from Zero", name: "Building from Zero", blurb: "Spots a gap, builds the business case and launches new categories, products and programmes." },
  { id: "leadership", short: "Leadership", name: "Team Leadership & Coaching", blurb: "Sets targets, trains people and grows teams that perform." },
  { id: "stakeholders", short: "Stakeholders", name: "Executive & Stakeholder Relations", blurb: "Trusted by chairmen, CEOs, embassies and government bodies to carry their priorities." },
  { id: "resilience", short: "Under Pressure", name: "Delivering Under Pressure", blurb: "Keeps revenue moving through crises, transitions and uncertain markets." },
  { id: "communication", short: "Communication", name: "Communication & Brand Presence", blurb: "A confident public voice for brands, and a coach who teaches others to find theirs." },
  { id: "digital", short: "Digital & AI", name: "Digital, Data & AI Fluency", blurb: "Uses data, CRM and AI to modernise how organisations sell." }
];

window.ROLES = [
  { id: "abyat", name: "Abyat Megastore", title: "Head of Travel & Executive Office Manager", period: "2026 – Present", sector: "Home & lifestyle retail" },
  { id: "kac", name: "Kuwait Airways", title: "Corporate Sales Expert & Acting Head of Travel Agencies", period: "2025 – 2026", sector: "Travel & distribution" },
  { id: "ba", name: "British Airways", title: "Key Account Manager, Kuwait", period: "2007 – 2025", sector: "Travel & distribution" },
  { id: "cva", name: "The Confident Voice Academy", title: "Founder & Lead Facilitator", period: "Alongside her career", sector: "Education & coaching" },
  { id: "learn", name: "Learning", title: "Continuous professional development", period: "1998 – 2026", sector: "Education" }
];

// Each proof point is a smaller star. `skills` links it to the skill stars it proves.
window.PROOFS = [
  { role: "abyat", skills: ["negotiation", "stakeholders"], text: "Restructured corporate travel: rewrote the policy and signed new suppliers in Qatar, KSA and Kuwait with extended credit, targeting a 15% cut in spend in Year 1." },
  { role: "abyat", skills: ["launch", "growth"], text: "Building a new Gifting category across e-commerce and stores, from supplier sourcing to financial model, with a projected first-year ROI of KWD 100K." },
  { role: "abyat", skills: ["launch", "stakeholders"], text: "Developed the KSA go-to-market strategy with marketing, designers and architects, and is helping plan the Qatar market launch." },
  { role: "abyat", skills: ["stakeholders", "leadership"], text: "Supports the CEO day to day across commercial, administrative and strategic priorities." },

  { role: "kac", skills: ["negotiation", "growth"], text: "Closed about KWD 4M in new corporate deals in the first year through three-way agreements with corporate clients and agents." },
  { role: "kac", skills: ["resilience", "negotiation"], text: "Secured KWD 558K across 8 charter agreements during the 2026 regional instability." },
  { role: "kac", skills: ["stakeholders", "negotiation", "resilience"], text: "Signed a strategic MOU with a major regional retail group under the Chairman's direction." },
  { role: "kac", skills: ["leadership", "growth"], text: "Oversaw a KWD 80M trade portfolio across 400+ partner agencies and led a team of 5." },
  { role: "kac", skills: ["launch", "digital"], text: "Designed the company's first loyalty programme for small and mid-sized businesses: tier design, financial model and ROI metrics." },
  { role: "kac", skills: ["digital", "launch"], text: "Started a digital distribution strategy using NDC and AI-enabled offers to cut channel costs." },
  { role: "kac", skills: ["stakeholders", "communication"], text: "Built partnerships with tourism authorities, embassies and international retail brands." },
  { role: "kac", skills: ["launch", "growth"], text: "Opened new markets: pioneered new charter destinations and closed two annual pilgrimage route deals worth KWD 125K." },
  { role: "kac", skills: ["leadership"], text: "Promoted to Acting Head of Travel Agencies within four months of joining." },

  { role: "ba", skills: ["growth"], text: "Owned a portfolio of agencies and corporate clients worth about KWD 20M in revenue every year." },
  { role: "ba", skills: ["negotiation", "growth"], text: "Negotiated bespoke corporate deals worth about KWD 9M a year with oil companies and financial institutions." },
  { role: "ba", skills: ["launch", "growth"], text: "Created new consumer offers for niche segments (marine, students, armed forces) adding KWD 1.5M+ a year." },
  { role: "ba", skills: ["stakeholders", "negotiation"], text: "Co-managed joint business agreements with American Airlines and Qatar Airways worth KWD 1.5M+." },
  { role: "ba", skills: ["digital", "communication"], text: "Drove 20%+ adoption of a new digital sales channel (NDC) in one year through partner education." },
  { role: "ba", skills: ["communication", "stakeholders"], text: "The public face of the brand in Kuwait across media, industry forums and high-profile events." },
  { role: "ba", skills: ["leadership"], text: "Led a call-centre and retail team of six with ongoing training and performance coaching." },
  { role: "ba", skills: ["resilience", "growth"], text: "Took over accounts in Bahrain and Qatar during a regional transition and kept them growing." },
  { role: "ba", skills: ["resilience", "growth"], text: "5× Sales Excellence Award for Asia Pacific & Middle East, including through COVID-19." },
  { role: "ba", skills: ["growth", "launch"], text: "Converted 150+ new business leads, and enrolled 40+ small businesses into a loyalty programme in a single year." },
  { role: "ba", skills: ["resilience", "communication"], text: "Turned customer complaints and escalations into new commercial opportunities." },

  { role: "cva", skills: ["launch", "communication", "leadership"], text: "Founded The Confident Voice Academy: public speaking and confidence programmes for children aged 10 to 16." },

  { role: "learn", skills: ["digital"], text: "AI Prompt Engineering (Vanderbilt), Generative AI for Sales (IBM), plus Salesforce, Tableau and Amadeus." },
  { role: "learn", skills: ["leadership", "communication"], text: "Certified trainer (BA facilitation course), nominated for a McKinsey Leadership Programme, and Strategic Leadership at Gies, University of Illinois." }
];
