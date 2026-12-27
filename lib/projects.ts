export interface Project {
  slug: string
  name: string
  industry: string
  /** One line: who they are and what the site is for. */
  summary: string
  /** Leave out when the live site is down, so visitors never hit a dead link. */
  url?: string
  /** File in /public/work. Leave out if there is no screenshot. */
  image?: string
  /** Featured projects get a case study page at /work/[slug]. */
  study?: {
    headline: string
    brief: string
    built: string[]
    why: string
    /** Add a real, checkable result here and it will appear on the page. */
    result?: string
  }
}

export const projects: Project[] = [
  {
    slug: "snip-dark",
    name: "SnipDark Salon & Spa",
    industry: "Beauty and wellness",
    summary: "Two-branch salon and spa in Davanagere that takes its bookings on WhatsApp.",
    url: "https://snipdark.com/",
    image: "snip-dark.webp",
    study: {
      headline: "A salon site where every service is one tap from a booking",
      brief:
        "SnipDark runs two branches in Davanagere and serves men and women. Visitors need to find a service, see the current offers and book a slot without filling in a long form.",
      built: [
        "Service menu split into men, women, spa and bridal",
        "WhatsApp booking on each service, with the message already written",
        "Offers, memberships and gift cards that can be claimed from the page",
        "A section for each branch with a map, directions and its own phone number",
        "A franchise page for business enquiries",
      ],
      why: "People book salons from their phones, often while comparing two or three. Opening a ready-written WhatsApp message removes the step where most of them would drop off.",
    },
  },
  {
    slug: "bangalore-gastro",
    name: "Bangalore Gastro Centre",
    industry: "Healthcare",
    summary: "NABH-accredited gastroenterology hospital with branches in HSR Layout and Sarjapur.",
    url: "https://www.bangaloregastrocentre.com/",
    image: "bangalore-gastro.webp",
    study: {
      headline: "A hospital site that gets patients to the right doctor",
      brief:
        "BGC treats digestive conditions across two Bangalore branches. The site has to serve worried patients, referring families and international visitors, and each of them arrives with a different question.",
      built: [
        "Specialities and treatments organised by condition",
        "Doctor directory with a profile for each consultant",
        "Appointment booking reachable from every page",
        "Patient testimonials, videos and a health blog",
        "A language selector and a section for international patients",
      ],
      why: "Patients search by symptom or by doctor, rarely by department. The structure follows those two routes and keeps the booking button in the same place throughout.",
    },
  },
  {
    slug: "samagra-interiors",
    name: "Samagra Interiors",
    industry: "Interior design",
    summary: "Interior design firm in Bangalore and Kerala selling fixed-price home packages.",
    url: "https://www.samagrainteriors.com/",
    image: "samagra-interiors.webp",
    study: {
      headline: "An interiors site that shows its prices",
      brief:
        "Samagra sells interiors as packages with a set price, which is unusual in a trade where the first answer is often “it depends”. The site needed to make that clear straight away.",
      built: [
        "Package pages for Essential, Premium, Signature and custom work",
        "Quote form in the first screen, plus a separate quote calculator",
        "Five-step process from first call to handover",
        "Product and service pages",
        "Contact details for both the Bangalore and Thrissur offices",
      ],
      why: "Visible prices filter out enquiries that would never fit and give serious buyers a reason to leave their number.",
    },
  },
  {
    slug: "neo-heights",
    name: "Neo Heights",
    industry: "Construction",
    summary: "Industrial and commercial builder, part of the Arul Group.",
    url: "https://www.neoheights.com/",
    image: "neo-heights.webp",
    study: {
      headline: "A corporate site for a company that builds factories",
      brief:
        "Neo Heights builds industrial and commercial facilities. Its buyers are procurement and project teams who want to see past work, capability and scale before they pick up the phone.",
      built: [
        "Project library with ongoing and completed filters",
        "A page for each service, from civil works to pre-engineered buildings",
        "Client list, leadership team and company history",
        "Downloadable brochure for internal circulation",
        "Light and dark themes, a newsroom and an enquiry form",
      ],
      why: "On large contracts, the person browsing is seldom the one who signs. The site gives them material they can forward: project pages, a brochure and named contacts.",
    },
  },
  {
    slug: "antara-studios",
    name: "Antara Studios",
    industry: "Interior design",
    summary: "Bangalore studio offering turnkey interiors, architecture and renovation.",
    url: "https://antarastudios.com/",
    image: "antara-studios.webp",
    study: {
      headline: "A design studio site led by the work",
      brief:
        "Antara Studios designs homes and commercial spaces in Bangalore. The site needed to feel like the interiors it sells, and still bring in enquiries from local search.",
      built: [
        "Full-screen opening image with a free consultation offer",
        "Service pages for interiors, architecture, construction, renovation and landscaping",
        "Project gallery and a blog",
        "Landing pages for local searches, such as interior designers in Indiranagar",
        "Quote pop-up and WhatsApp on every page",
      ],
      why: "People search for designers by neighbourhood. Pages written for those searches bring in visitors who are already looking nearby.",
    },
  },
  {
    slug: "saaranj",
    name: "Saaranj Ventures",
    industry: "Construction",
    summary: "Construction and building materials group, from ready-mix concrete to roads.",
    url: "https://www.saaranj.com/",
    image: "saaranj.webp",
    study: {
      headline: "One site for five building businesses",
      brief:
        "Saaranj sells ready-mix concrete, aggregates and solid blocks, and also builds roads and homes. Each line has its own buyers, and they all share one name.",
      built: [
        "A page for each business line, linked from the main menu",
        "Seven-stage process from consultation to handover",
        "Client and supplier brands shown together",
        "Consultation form that asks for location, budget and requirement",
      ],
      why: "A contractor ordering concrete and a family planning a house need different pages. Splitting them early means each one only reads what applies to them.",
    },
  },
  { slug: "dr-yasaswis", name: "Dr. Yasaswi’s", industry: "Healthcare", summary: "Brain, spine and neuro centre in HSR Layout.", url: "https://dryasaswis.com/", image: "dr-yasaswis.webp" },
  { slug: "teachers-by-choice", name: "Teachers By Choice", industry: "Education", summary: "One-to-one online tutoring for grades 4 to 12.", url: "https://www.teachersbychoice.in/", image: "teachers-by-choice.webp" },
  { slug: "harvis-infra", name: "Harvis Infra", industry: "Construction", summary: "Road construction materials and logistics.", url: "https://www.harvisinfra.com/", image: "harvis-infra.webp" },
  { slug: "charge-infra", name: "Charge Infra", industry: "Construction", summary: "Turnkey construction and interiors.", url: "https://www.chargeinfra.com/", image: "charge-infra.webp" },
  { slug: "neo-leather", name: "Neo Leather", industry: "Furniture", summary: "Leather sofas and furniture.", url: "https://neoleather.in/", image: "neo-leather.webp" },
  { slug: "yuvi-builders", name: "Yuvi Builders", industry: "Real estate", summary: "Construction, renovation and property listings.", url: "https://www.yuvibuilders.com/", image: "yuvi-builders.webp" },
  { slug: "turbo-car", name: "Turbo Car Care", industry: "Automotive", summary: "Paint protection film and ceramic coating.", url: "https://www.turbocarcare.in/", image: "turbo-car.webp" },
  { slug: "look-and-live", name: "Look & Live", industry: "Interior design", summary: "Home interiors and styling.", url: "https://www.lookandlive.in/", image: "look-and-live.webp" },
  { slug: "tassels", name: "Tassels", industry: "Interior design", summary: "Blinds, furnishings and interiors.", url: "https://www.tasselsinterior.com/", image: "tassels.webp" },
  { slug: "iconhomz", name: "Iconhomz", industry: "Real estate", summary: "Plots and residential projects.", url: "https://www.iconhomz.com/" },
  { slug: "vedaearth", name: "Vedaearth Lounge", industry: "Beauty and wellness", summary: "Women-only spa in Bangalore.", url: "https://vedaearthloungespa.com/" },
  // The sites below did not load properly when checked on 27 Dec 2026.
  // Add `url` back once each one is confirmed working.
  { slug: "tuff-ppf", name: "Tuff PPF", industry: "Automotive", summary: "Paint protection film installers." }, // redirects to an unrelated domain
  { slug: "prasiddhi", name: "Prasiddhi Cloud 9", industry: "Real estate", summary: "Campaign page for a housing project." }, // expired certificate
  { slug: "sangeetha", name: "Sangeetha Tyres", industry: "Automotive", summary: "Tyre retail and car services." }, // expired certificate
  { slug: "shreya-hearings", name: "Shreya Hearings", industry: "Healthcare", summary: "Hearing care clinic." }, // 404
  { slug: "miracle-stonex", name: "Miracle Stonex", industry: "Construction", summary: "Granite and stone manufacturer." }, // server unreachable
]

export const featured = projects.filter((p) => p.study)
export const others = projects.filter((p) => !p.study)
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
