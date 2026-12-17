// 2027 AI & product conference data. Edit events here.
const WAYS = {
  free:{g:"✦", label:"Free", long:"Free to attend", how:"Register early, because free tickets run out. Livestreams count too."},
  speak:{g:"◎", label:"Speak", long:"Speak (call for papers)", how:"Answer the call for papers. Speakers almost always get a free pass; ask whether travel is covered."},
  volunteer:{g:"♡", label:"Volunteer", long:"Volunteer", how:"Work a few shifts for a full pass, and meet the organizers while you're there."},
  scholar:{g:"✧", label:"Scholarship", long:"Scholarship / diversity pass", how:"Apply to the organizer's scholarship, women-in-tech or inclusion program. Places are limited, so apply early."},
  creator:{g:"◐", label:"Creator pass", long:"Creator / media pass", how:"Pitch event coverage in exchange for press, creator or community-partner accreditation."},
  apply:{g:"✉", label:"Apply / invite", long:"Application or invitation", how:"Attendance is curated. Apply with a clear profile, or ask your employer to nominate you."}
};
const M = ["January","February","March","April","May","June","July","August","September","October","November","December"];

// ok:true = confirmed 2027 date · ok:false = usual month, 2027 not announced
const E = [
 // ---------- INDIA ----------
 {n:"Grace Hopper Celebration India",r:"india",m:1,s:20,d:"Jan 20–22",c:"Bengaluru",f:"Asia's largest gathering of women in tech: AI, product and career tracks.",p:"Paid",w:["scholar","speak","volunteer"],ok:true,u:"https://ghci.anitabindia.org/",t:"Women can get a free full pass through the Advancing Inclusion Program."},
 {n:"Software Product Management Summit",r:"india",m:2,s:11,d:"Feb 11–13",c:"IIM Bangalore",f:"Academic and industry product management: keynotes, workshops and a case competition.",p:"Paid",w:["speak"],ok:true,u:"https://easychair.org/cfp/spmsummit2027",t:"The research track (Feb 11) takes paper submissions."},
 {n:"Nasscom Technology & Leadership Forum",r:"india",m:2,s:24,d:"Feb 24–25",c:"Mumbai",f:"Enterprise tech and AI strategy for CXOs and founders.",p:"Paid delegate pass (tiered pricing)",w:["apply"],ok:true,u:"https://nasscom.in/ntlf/",t:"Most efficiently attended on an employer nomination."},
 {n:"MLDS — Hyderabad",r:"india",m:3,s:4,d:"Mar 4–5",c:"Hyderabad",f:"Agentic AI for developers and AI product builders (AIM).",p:"Paid",w:["speak","creator"],ok:true,u:"https://events.aim.media/discover-events/mlds-2027"},
 {n:"MLDS — Bengaluru",r:"india",m:3,s:16,d:"Mar 16–17",c:"Bengaluru",f:"India's largest agentic AI developer conference, 9th edition (AIM).",p:"Paid",w:["speak","creator"],ok:true,u:"https://events.aim.media/discover-events/mlds-2027"},
 {n:"The Fifth Elephant",r:"india",m:7,s:0,d:"usually mid-year",c:"Bengaluru",f:"Community-run conference for data, ML and AI practitioners (Hasgeek).",p:"Paid, low cost",w:["speak","volunteer"],ok:false,t:"Open call for papers that favors practitioners. A good first big stage."},
 {n:"Cypher 2027",r:"india",m:9,s:15,d:"Sep 15–17",c:"Bengaluru",f:"India's biggest AI conference: GenAI, agents, enterprise AI. 7,000+ attendees.",p:"About ₹6,000 in 2026",w:["speak","creator","volunteer"],ok:true,u:"https://cypher.analyticsindiamag.com/",t:"First Access pricing ends Feb 12, 2027."},
 {n:"Global Fintech Fest",r:"india",m:9,s:0,d:"usually Aug–Oct",c:"Mumbai",f:"Fintech product, AI and policy.",p:"Paid; some free passes",w:["creator","speak","free"],ok:false},
 {n:"TechSparks",r:"india",m:11,s:0,d:"usually Q4",c:"Bengaluru",f:"YourStory's startup and AI festival.",p:"Paid",w:["creator","speak"],ok:false},
 {n:"Product (Un)Conference",r:"india",m:11,s:0,d:"usually November",c:"Bengaluru",f:"The Product Folks' flagship gathering for India's PM community.",p:"Free in 2026",w:["free","speak","volunteer"],ok:false,u:"https://www.theproductfolks.com/product-unconference-2026",t:"The strongest product community network in India."},

 // ---------- UNITED STATES ----------
 {n:"Product-Led Summit — Washington DC",r:"us",m:1,s:27,d:"Jan 27",c:"Washington, DC",f:"Product-led growth, product ops, AI in product.",p:"Paid",w:["speak","creator"],ok:true,u:"https://world.productledalliance.com/location/washington"},
 {n:"ProductWorld",r:"us",m:2,s:9,d:"Feb 9–11",c:"Santa Clara",f:"Product management, AI and developer products (with DeveloperWeek).",p:"Paid; expo passes have been free in past years",w:["speak","free"],ok:true,u:"https://productworld.co/",t:"Large, accessible call for papers."},
 {n:"Product-Led Summit — Austin",r:"us",m:2,s:23,d:"Feb 23–24",c:"Austin",f:"Product-led growth, product ops, AI in product.",p:"Paid",w:["speak","creator"],ok:true,u:"https://world.productledalliance.com/location/austin/"},
 {n:"Gartner Product Leadership",r:"us",m:3,s:8,d:"Mar 8–9",c:"Grapevine, TX",f:"Enterprise product leadership.",p:"Expensive",w:["apply"],ok:true,u:"https://www.gartner.com/en/conferences/na/product-leadership-us",t:"Get your employer to pay for this one."},
 {n:"SXSW",r:"us",m:3,s:15,d:"Mar 15–21",c:"Austin",f:"Tech, culture, AI and the creator economy.",p:"Paid",w:["creator","volunteer","speak"],ok:true,u:"https://www.sxsw.com/",t:"Apply for press or creator credentials. Talk submissions (PanelPicker) for 2028 likely open around June 2027."},
 {n:"NVIDIA GTC",r:"us",m:3,s:15,d:"Mar 15–18",c:"San Jose",f:"AI infrastructure, models and agents.",p:"Paid; keynotes online",w:["free"],ok:true,t:"One source lists these dates; check them on nvidia.com."},
 {n:"Product-Led Summit — New York",r:"us",m:3,s:18,d:"Mar 18–19",c:"New York",f:"Product-led growth, with a Product Ops Summit and CPO Summit alongside.",p:"Paid",w:["speak","creator"],ok:true,u:"https://world.productledalliance.com/location/newyork"},
 {n:"Product-Led Summit — Denver",r:"us",m:4,s:7,d:"Apr 7–8",c:"Denver",f:"Product-led growth, product ops, AI in product.",p:"Paid",w:["speak"],ok:true,u:"https://world.productledalliance.com/location/denver"},
 {n:"Google Cloud Next",r:"us",m:4,s:13,d:"Apr 13–15",c:"Las Vegas",f:"Enterprise AI and agents.",p:"Paid",w:["speak","free"],ok:true},
 {n:"AI Product Summit",r:"us",m:4,s:14,d:"Apr 14",c:"San Jose",f:"Specifically about AI product management.",p:"Paid",w:["speak","creator"],ok:true,u:"https://world.productledalliance.com/location/ai/",t:"The most on-topic US event for AI PMs."},
 {n:"Pendomonium",r:"us",m:5,s:3,d:"May 3–5",c:"Raleigh, NC",f:"Product experience and analytics; 1,000+ product leaders.",p:"Paid",w:["speak"],ok:true,u:"https://www.pendo.io/pendomonium/"},
 {n:"UXDX USA",r:"us",m:5,s:10,d:"May 10–12",c:"New York + virtual",f:"Product, UX and engineering together.",p:"Paid",w:["speak"],ok:true,u:"https://uxdx.com/usa/2027/"},
 {n:"SaaStr AI Annual",r:"us",m:5,s:11,d:"May 11–12",c:"SF Bay Area",f:"B2B SaaS and AI go-to-market.",p:"Paid",w:["volunteer","creator"],ok:true,u:"https://www.saastrannual.com/"},
 {n:"ProductCon New York",r:"us",m:5,s:18,d:"May 18",c:"New York + online",f:"Product School's AI conference for product leaders.",p:"Free tickets",w:["free","speak","creator"],ok:true,u:"https://www.eventbrite.com/e/productcon-new-york-the-ai-conference-for-product-leaders-tickets-1998361790911"},
 {n:"Microsoft Build · Google I/O",r:"us",m:5,s:0,d:"usually May",c:"Seattle · Mountain View",f:"AI platform launches.",p:"Paid; free livestream",w:["free","speak"],ok:false},
 {n:"Figma Config",r:"us",m:5,s:25,d:"May 25–27",c:"San Francisco",f:"Design, product and AI-native product building.",p:"Paid; free virtual",w:["free","speak"],ok:true,u:"https://config.figma.com/",t:"2027 speaker applications closed Nov 16, 2026, so aim for 2028."},
 {n:"Product-Led Summit — Seattle",r:"us",m:6,s:16,d:"Jun 16–17",c:"Seattle",f:"Product-led growth, product ops, AI in product.",p:"Paid",w:["speak"],ok:true,u:"https://world.productledalliance.com/location/seattle"},
 {n:"AI Engineer World's Fair",r:"us",m:6,s:29,d:"Jun 29–Jul 1",c:"San Francisco",f:"The largest AI engineering event (about 10,000 people), with AI product tracks.",p:"Paid",w:["speak","volunteer","scholar","creator"],ok:true,u:"https://ai.engineer/worldsfair/2027",t:"Scholarships have been offered in past years."},
 {n:"Product-Led Festival NYC",r:"us",m:7,s:8,d:"Jul 8",c:"New York",f:"Product-led growth.",p:"Paid",w:["speak"],ok:true,u:"https://world.productledalliance.com/location/newyorkfestival"},
 {n:"CPO Summit — Boston",r:"us",m:8,s:20,d:"Aug 20",c:"Boston",f:"Product leadership.",p:"Paid",w:["speak","apply"],ok:true,u:"https://world.productledalliance.com/location/cpoboston"},
 {n:"INDUSTRY: The Product Conference",r:"us",m:9,s:0,d:"usually September",c:"Cleveland",f:"The leading US conference for product practitioners (Product Collective).",p:"Paid",w:["speak","volunteer"],ok:false},
 {n:"Product-Led Summit — San Francisco",r:"us",m:9,s:22,d:"Sep 22–23",c:"San Francisco",f:"Product-led growth and product ops.",p:"Paid",w:["speak","creator"],ok:true,u:"https://world.productledalliance.com/location/sanfrancisco"},
 {n:"Women In Product Conference",r:"us",m:10,s:0,d:"usually Sep–Oct",c:"Bay Area",f:"Women in product; the 2026 edition was a leadership edition.",p:"~$795; streaming $99–249",w:["speak","scholar"],ok:false,u:"https://womeninproduct.swoogo.com/26wip",t:"Ask about community tickets and sponsor access codes."},
 {n:"ProductCon San Francisco",r:"us",m:10,s:0,d:"usually October",c:"San Francisco",f:"Product School's AI conference for product leaders.",p:"Free",w:["free","speak"],ok:false},
 {n:"TechCrunch Disrupt",r:"us",m:10,s:0,d:"usually October",c:"San Francisco",f:"Startups and AI.",p:"Paid",w:["volunteer","creator"],ok:false},
 {n:"Microsoft Ignite · AWS re:Invent",r:"us",m:11,s:0,d:"usually Nov–Dec",c:"San Francisco · Las Vegas",f:"Enterprise AI platforms.",p:"Paid; free online",w:["free","speak"],ok:false},

 // ---------- REST OF WORLD ----------
 {n:"Web Summit Qatar",r:"row",m:1,s:31,d:"Jan 31–Feb 3",c:"Doha",f:"Startups, AI and investors.",p:"Paid",w:["scholar","creator","volunteer"],ok:true,u:"https://qatar.websummit.com/",t:"Discounted Women in Tech tickets."},
 {n:"AI Engineer Europe",r:"row",m:2,s:17,d:"Feb 17–19",c:"London",f:"AI engineering and AI product; 2,000+ attendees.",p:"Paid",w:["speak","volunteer","creator"],ok:true,u:"https://ai.engineer/"},
 {n:"ProductCon London",r:"row",m:2,s:23,d:"Feb 23",c:"London",f:"Product School's AI conference for product leaders, at the Barbican.",p:"Free tickets",w:["free","speak"],ok:true,u:"https://productschool.com/productcon/london-2027"},
 {n:"AI Product Day",r:"row",m:3,s:22,d:"Mar 22",c:"Paris",f:"Specifically about AI product management.",p:"Paid",w:["speak"],ok:true,u:"https://www.billetweb.fr/ai-product-day-27"},
 {n:"Product at Heart Leadership",r:"row",m:4,s:12,d:"Apr 12–13",c:"Hamburg",f:"Product leadership.",p:"Paid",w:["speak","apply"],ok:true,u:"https://productatheart.com/leadership"},
 {n:"Productlab Session Milan",r:"row",m:4,s:22,d:"Apr 22–23",c:"Milan",f:"In-house product teams.",p:"Paid",w:["speak"],ok:true,u:"https://productlab.app/sessions"},
 {n:"ProductWorld EU",r:"row",m:5,s:6,d:"May 6–7",c:"Opatija, Croatia",f:"Product management.",p:"Paid",w:["speak"],ok:true,u:"https://www.productworld.eu/"},
 {n:"Productlab Session Warsaw",r:"row",m:5,s:13,d:"May 13–14",c:"Warsaw",f:"In-house product teams.",p:"Paid",w:["speak"],ok:true,u:"https://productlab.app/sessions"},
 {n:"Productlab Session Amsterdam",r:"row",m:5,s:20,d:"May 20–21",c:"Amsterdam",f:"In-house product teams.",p:"Paid",w:["speak"],ok:true,u:"https://productlab.app/sessions"},
 {n:"Web Summit Vancouver",r:"row",m:5,s:25,d:"May 25–28",c:"Vancouver",f:"Global tech; North America edition.",p:"Paid",w:["scholar","creator","volunteer"],ok:true,u:"https://vancouver.websummit.com/"},
 {n:"Product-Led Summit Amsterdam",r:"row",m:5,s:26,d:"May 26–27",c:"Amsterdam",f:"Product-led growth and product ops.",p:"Paid",w:["speak"],ok:true,u:"https://world.productledalliance.com/location/amsterdam"},
 {n:"Leading the Product",r:"row",m:5,s:28,d:"May 28",c:"Sydney",f:"Australia's main product management conference.",p:"Paid",w:["speak"],ok:true,u:"https://www.leadingtheproduct.com/conference/sydney-2027/"},
 {n:"Product Pro Summit",r:"row",m:6,s:2,d:"Jun 2",c:"Gdynia, Poland",f:"A retreat for 200 senior PMs (5+ years' experience).",p:"3,490 PLN",w:["apply"],ok:true,t:"Every application is screened."},
 {n:"Product Academy Summit",r:"row",m:6,s:9,d:"Jun 9–10",c:"Zurich",f:"Product management craft.",p:"Paid",w:["speak"],ok:true,u:"https://productacademy.ch/courses/product-academy-summit"},
 {n:"Web Summit Rio",r:"row",m:6,s:14,d:"Jun 14–17",c:"Rio de Janeiro",f:"Global tech; Latin America edition.",p:"Paid",w:["scholar","creator","volunteer"],ok:true,u:"https://rio.websummit.com/"},
 {n:"GrowthMinded Superheroes",r:"row",m:6,s:15,d:"Jun 15",c:"Frankfurt",f:"Customer centricity and AI, with hands-on workshops.",p:"Paid",w:["speak"],ok:true,u:"https://www.growthmindedsuperheroes.com/"},
 {n:"Product-Led Festival London",r:"row",m:6,s:16,d:"Jun 16",c:"London",f:"Product-led growth.",p:"Paid",w:["speak"],ok:true,u:"https://world.productledalliance.com/location/londonjune/"},
 {n:"design + AI",r:"row",m:6,s:16,d:"Jun 16–17",c:"Brighton",f:"Designing products with AI.",p:"Paid",w:["speak"],ok:true,u:"https://designplusaisummit.com/"},
 {n:"Product at Heart",r:"row",m:6,s:25,d:"Jun 25",c:"Hamburg",f:"A curated conference for curious product people.",p:"Paid",w:["speak"],ok:true,u:"https://productatheart.com/conference"},
 {n:"VivaTech · London Tech Week",r:"row",m:6,s:0,d:"usually June",c:"Paris · London",f:"Big tech and AI; London Tech Week includes the AI Summit.",p:"Paid; some free expo passes",w:["creator","scholar"],ok:false},
 {n:"Productlab Conference",r:"row",m:9,s:7,d:"Sep 7–9",c:"Berlin",f:"Leaders Lab, Craft & AI Labs, then a main conference day.",p:"Paid",w:["speak"],ok:true,u:"https://productlab.app/"},
 {n:"Future Product Days",r:"row",m:9,s:22,d:"Sep 22–24",c:"Berlin",f:"Product, design and AI.",p:"Paid",w:["speak"],ok:true,u:"https://www.futureproductdays.com/"},
 {n:"Mind the Product London",r:"row",m:10,s:11,d:"Oct 11–12",c:"London",f:"The best-known product management conference in the world (#mtpcon).",p:"Paid",w:["speak","volunteer","creator"],ok:true,u:"https://www.mindtheproduct.com/",t:"The call for papers usually opens in spring."},
 {n:"Just Product",r:"row",m:10,s:15,d:"Oct 15",c:"Munich + virtual",f:"Product management.",p:"Paid; virtual option",w:["speak"],ok:true},
 {n:"GITEX Global",r:"row",m:10,s:0,d:"usually October",c:"Dubai",f:"Global tech and AI expo.",p:"Paid",w:["creator","volunteer"],ok:false},
 {n:"Productized",r:"row",m:10,s:27,d:"Oct 27–28",c:"Lisbon",f:"Europe's longest-running product conference.",p:"From €295 (2026 price)",w:["speak","volunteer"],ok:true,u:"https://productized.co/conference"},
 {n:"Web Summit Lisbon",r:"row",m:11,s:8,d:"Nov 8–11",c:"Lisbon",f:"The flagship Web Summit: global tech and AI.",p:"Paid",w:["scholar","creator","volunteer"],ok:true,u:"https://websummit.com/women-in-tech/",t:"Discounted Women in Tech tickets."},
 {n:"Slush",r:"row",m:11,s:0,d:"usually November",c:"Helsinki",f:"Startups and investors.",p:"Paid",w:["volunteer","creator"],ok:false,t:"Runs one of the largest volunteer programs of any tech event."},

 // ---------- ONLINE ----------
 {n:"UX360 Virtual Summit",r:"online",m:2,s:3,d:"Feb 3–4",c:"Online",f:"UX research excellence.",p:"Paid / virtual",w:["speak"],ok:true,u:"https://virtual.ux360summit.com/"},
 {n:"World Product Day",r:"online",m:5,s:0,d:"usually May",c:"Everywhere",f:"Mind the Product's global day of free local product events.",p:"Free",w:["free","speak"],ok:false},
 {n:"ProductTank meetups",r:"online",m:0,s:0,d:"every month",c:"Bengaluru, Mumbai, Delhi, NYC, London and more",f:"Local product management meetups worldwide.",p:"Free",w:["free","speak"],ok:true,t:"The easiest stage to start on, and a way to build a speaking reel."}
];

const WAY_PLAY = [
  {k:"free",h:"Show up free",p:"ProductCon, ProductTank, World Product Day, The Product Folks, and the livestreams from Build, I/O and GTC.",b:"Best for building a habit of attending."},
  {k:"speak",h:"Speak",p:"Write one strong talk and submit it to ten calls for papers. Speakers get a free pass, and sometimes travel and a hotel.",b:"Calls usually open 4–6 months before the event."},
  {k:"creator",h:"Creator pass",p:"Offer coverage of the event (reels, carousels, a recap thread) in exchange for press, creator or community-partner accreditation.",b:"Strongest at SXSW, Web Summit, Cypher, AI Engineer and Slush."},
  {k:"scholar",h:"Scholarships",p:"GHCI's Advancing Inclusion Program, Web Summit's Women in Tech tickets, AI Engineer scholarships, community tickets at Women In Product.",b:"Limited places, so apply in the first week."},
  {k:"volunteer",h:"Volunteer",p:"One or two shifts for a full pass, and you get to know the people who run the event.",b:"SaaStr, Slush, Web Summit, SXSW, Mind the Product."},
  {k:"apply",h:"Employer budget",p:"Write a one-page business case: which sessions map to which team problems, and what you'll share back afterwards. Ask 6–8 weeks before early-bird pricing ends.",b:"The most reliable way to fund the expensive events."},
  {k:null,g:"✺",h:"Brand sponsor",p:"Check each event's sponsor list, then pitch an AI or PM tool company to cover your travel in exchange for disclosed content or a side event you host together.",b:"Always label it as an ad or paid partnership."}
];

