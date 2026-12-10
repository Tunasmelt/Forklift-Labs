export const projects = [
  {
    slug: "letap",
    title: "Letap International",
    kind: "Client work",
    tag: "Client work / 01",
    teaser: "Brand site for a merchant export house.",
    image: "/images/letap.svg",
    imageAlt: "Letap International website hero: large wordmark with a vertical shipment-stage navigation",
    tools: ["Brand", "Export", "Web"],
    desc: "A brand website for a Mumbai-based merchant export house established in 1990, tracking a shipment's story from origin through sealed, loaded, and in transit.",
    why: "Demonstrates the ability to translate a decades-old trading business into a distinctive, editorial web presence without losing its industry credibility.",
    arch: ["Origin", "The mark", "Sealed", "Loaded", "In transit"],
  },
  {
    slug: "docify",
    title: "Docify",
    kind: "Lab / Applied AI",
    tag: "Lab / Applied AI / 01",
    teaser: "Ask your documents, get answers with receipts.",
    image: "/images/docify.svg",
    imageAlt: "Docify landing page: dark hero with a document Q&A tagline and a green create-account button",
    tools: ["RAG", "Citations", "Verification"],
    desc: "A document Q&A tool that ingests PDFs, Word docs, slide decks, and HTML, then streams plain-language answers back with inline citations.",
    why: "Every citation is independently re-verified against the source after generation and labelled supported, partial, or unverified — trust in an answer is earned, not assumed.",
    arch: ["Document ingest", "Chunk & embed", "Retrieval", "Answer generation", "Citation verification"],
  },
  {
    slug: "cerebro",
    title: "Cerebro",
    kind: "Lab / Applied AI",
    tag: "Lab / Applied AI / 02",
    teaser: "Your documents, as a graph you can query.",
    image: "/images/cerebro.svg",
    imageAlt: "Cerebro landing page: dark purple hero with a network-graph illustration",
    tools: ["Knowledge graph", "RAG", "Retrieval"],
    desc: "A personal knowledge vault that turns stored documents into a queryable graph, answering plain-language questions by retrieving the exact nodes it used.",
    why: "Every answer traces back to the specific nodes and sources it was grounded in, making retrieval auditable instead of a black box or a decorative animation.",
    arch: ["Document vault", "Graph construction", "Query", "Node retrieval", "Grounded answer"],
  },
  {
    slug: "reminisce",
    title: "Reminisce",
    kind: "Lab / Applied AI",
    tag: "Lab / Applied AI / 03",
    teaser: "Your project context, always in the room.",
    image: "/images/reminisce.svg",
    imageAlt: "Reminisce landing page: dark hero with a golden constellation graphic and a start-free button",
    tools: ["Context", "Dev tools", "AI"],
    desc: "An AI context platform for developers: define a project once and keep every AI call, editor session, and teammate working from the same live context.",
    why: "Removes the repeated re-explaining of project context to AI tools by giving every call a shared, persistent source of truth.",
    arch: ["Project definition", "Context wizard", "Live context store", "AI call injection", "Team sync"],
  },
  {
    slug: "stakked",
    title: "Stakked",
    kind: "Lab / Product",
    tag: "Lab / Product / 01",
    teaser: "Make anything visual, ship it in one click.",
    image: "/images/stakked.svg",
    imageAlt: "Stakked landing page: black hero with a neon green tagline and canvas element toolbar",
    tools: ["Canvas", "No-code", "Publishing"],
    desc: "A drag-and-drop creative canvas for artists, designers, and photographers to build graphics, webpages, and digital art, then publish to a live URL or export as HTML.",
    why: "Collapses the gap between a visual idea and a shipped artifact — no code, no config, straight from canvas to a live link.",
    arch: ["Canvas editor", "12 native elements", "Theming", "Export (HTML/PNG/PDF)", "One-click publish"],
  },
  {
    slug: "antidote",
    title: "Antidote",
    kind: "Lab / Product",
    tag: "Lab / Product / 02",
    teaser: "Discover your music DNA.",
    image: "/images/antidote.svg",
    imageAlt: "Antidote landing page: black hero with red smoke gradient and a music DNA tagline",
    tools: ["Music", "Playlists", "Analysis"],
    desc: "Reads a listener's habits like a map — playlists form patterns, genres define direction, moods shape the journey — to surface what their music taste actually says about them.",
    why: "Turns raw playlist and listening data into a legible personal profile instead of a static, one-off wrapped-style summary.",
    arch: ["Playlist import", "Genre / mood extraction", "Pattern analysis", "Comparison", "Music DNA profile"],
  },
];

export const labs = [
  { n: "01", title: "Docify", body: "Verified RAG over documents — every citation checked against source." },
  { n: "02", title: "Cerebro", body: "Personal documents turned into a queryable, auditable knowledge graph." },
  { n: "03", title: "Reminisce", body: "Persistent, shared AI context across every call, session, and teammate." },
];

// ── Site content ────────────────────────────────────────────────────────
// Everything below drives the homepage sections. Edit freely: no component
// changes needed.

export const services = [
  {
    body: "I design and build web products end to end — architecture, backend, interface, and the boring parts that keep it running.",
    title: "Product engineering",
    file: "product-engineering.lift",
  },
  {
    body: "Retrieval, agents and AI features that show their work — answers you can trace back to a source, not a black box.",
    title: "Applied AI systems",
    file: "applied-ai.lift",
  },
  {
    body: "Editorial websites for businesses that deserve better than a template — distinctive, fast, and easy to keep current.",
    title: "Websites for brands",
    file: "brand-web.lift",
  },
];

// Each capability links to the projects that prove it (by slug).
export const capabilities = [
  {
    title: "Retrieval & RAG",
    body: "Ingest messy documents, chunk, embed, retrieve — and verify every citation against the source.",
    proof: ["docify", "cerebro"],
  },
  {
    title: "Knowledge graphs",
    body: "Turn a pile of files into a graph you can query, with answers that point at the nodes they used.",
    proof: ["cerebro"],
  },
  {
    title: "AI developer tooling",
    body: "Shared, persistent context so every AI call, editor session and teammate works from the same truth.",
    proof: ["reminisce"],
  },
  {
    title: "Creative tools & canvases",
    body: "Drag-and-drop editors, theming, export pipelines and one-click publishing.",
    proof: ["stakked"],
  },
  {
    title: "Data into insight",
    body: "Take raw behavioural data and turn it into something a person actually wants to read.",
    proof: ["antidote"],
  },
  {
    title: "Brand & editorial web",
    body: "Translate a real business and its history into a web presence with a point of view.",
    proof: ["letap"],
  },
];

// TODO: trim or extend to match the tools you actually use day to day.
export const toolbox = [
  "Next.js", "React", "Node.js", "LLM APIs", "Embeddings", "Vector search",
  "Knowledge graphs", "Email (Resend)", "Interface design", "Motion",
];

export const process = [
  { verb: "Pick up", when: "Day 1", body: "A call to understand the load: what it is, who it's for, and what done looks like." },
  { verb: "Lift", when: "Week 1", body: "Fixed scope, a clear plan, and first designs or architecture you can react to." },
  { verb: "Move", when: "Weeks 2–6", body: "I build in the open, with a working preview you can click every week." },
  { verb: "Drop off", when: "Launch", body: "Shipped, documented, and handed over — or kept running with me if you'd like." },
];

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Web products, AI features and systems, and websites for brands. The best fit is something technically awkward that needs one person to think about the whole system.",
  },
  {
    q: "Who will I actually be working with?",
    a: "Me. Forklift Labs is an independent practice, so you talk directly to the person designing and writing the code — no account managers, no hand-offs.",
  },
  {
    q: "How does pricing work?",
    a: "After an intro call I send a fixed-scope proposal with a fixed price. If the scope changes, we agree on it before any extra work starts.",
  },
  {
    q: "How long does a project take?",
    a: "Websites usually take two to four weeks. Product and AI builds depend on scope; most first versions ship within six to eight weeks.",
  },
  {
    q: "Can you work with my existing team or codebase?",
    a: "Yes. I can pick up an existing codebase, slot in alongside your engineers, or own a self-contained piece end to end.",
  },
  {
    q: "What happens after launch?",
    a: "You get the code, the docs and a walkthrough. If you want ongoing help, I offer a light monthly retainer for fixes and improvements.",
  },
];
