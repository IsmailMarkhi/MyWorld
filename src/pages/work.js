export const GH = "https://github.com/IsmailMarkhi";
export const LINKEDIN = "https://www.linkedin.com/in/ismail-markhi-a67033317/";

// Images show the actual public products. Entries without a public demo keep a code or inquiry link.
export const projects = [
  {
    name: "FeatureShoes",
    category: "Frontend",
    type: "Football storefront",
    repo: "fsh",
    demo: "https://markhifs.vercel.app/products",
    image: "/work/featureshoes.jpg",
    tone: "lilac",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    summary: "A football boot catalog with product browsing, a cart and a mobile shopping flow.",
    detail:
      "I built the storefront around the choices a player makes before ordering. The public React demo covers browsing and cart interactions. I also explored the operational side of a store in the Laravel projects below.",
  },
  {
    name: "DayDrop Crochet",
    category: "Frontend",
    type: "Interactive tools",
    demo: "https://daydrop-wallpapers.netlify.app/crochet/",
    image: "/work/day.jpg",
    tone: "sand",
    stack: ["JavaScript", "Responsive UI", "Netlify"],
    summary: "A yarn calculator and blanket planner that turn a pattern into a shopping list.",
    detail:
      "The page brings blanket sizes, stripe previews and yarn estimates into one place. Makers can plan a project before choosing a pattern.",
  },
  {
    name: "DayDrop Wallpapers",
    category: "Frontend",
    type: "Digital products",
    demo: "https://daydrop-wallpapers.netlify.app/",
    image: "/work/wall.jpg",
    tone: "sky",
    stack: ["JavaScript", "Personalization", "Netlify"],
    summary: "A wallpaper studio for customizing desktop and phone backgrounds with a name.",
    detail:
      "I wanted visitors to see their own design before downloading it. They can browse collections, try a name or initials and download a sample.",
  },
  {
    name: "DentalCare",
    category: "Frontend",
    type: "Clinic website",
    repo: "Dentist",
    demo: "https://dentist-woad.vercel.app/",
    image: "/work/dental.jpg",
    tone: "sage",
    stack: ["React", "JavaScript", "CSS"],
    summary: "A responsive landing page that helps patients find treatments and contact a clinic.",
    detail:
      "I organized treatments, the clinic introduction and contact information around a clear appointment call to action. This is a frontend demonstration.",
  },
  {
    name: "OrderTrack",
    category: "Full-stack",
    type: "Order dashboard",
    repo: "ordertrack",
    stack: ["React", "Laravel", "REST API"],
    summary: "An order dashboard with record details and status changes.",
    detail:
      "The React frontend separates the order list from a single order’s details. The Laravel API handles creating, editing and deleting records, with a separate route for status changes.",
  },
  {
    name: "Global Medical Cabinet",
    category: "Full-stack",
    type: "In progress",
    stack: ["Laravel", "React", "Inertia.js", "MySQL"],
    summary: "A multi-clinic publishing platform with an admin dashboard. Currently in development.",
    detail:
      "I’m working on reusable clinic pages, media management, access roles and search metadata so each team can maintain its own site. The project has no public demo yet.",
  },
  {
    name: "Le 33 Design",
    category: "Frontend",
    type: "Studio portfolio",
    repo: "des33",
    demo: "https://des33-iota.vercel.app/",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    summary: "A French interior design portfolio with individual project pages.",
    detail:
      "The project pairs a public gallery with an admin interface for adding work. Visitors can explore the studio’s services, open a project and find the inquiry form.",
  },
  {
    name: "Trailblazer SS",
    category: "Full-stack",
    type: "Store operations",
    repo: "TrailblazerSS",
    stack: ["Laravel", "Inertia.js", "React", "CJ API"],
    summary: "Storefront and admin tools for products, orders and shipment tracking.",
    detail:
      "The application separates customer order tracking from the admin dashboard. The back office includes supplier product imports and order management.",
  },
  {
    name: "Store management",
    category: "Full-stack",
    type: "Course project",
    repo: "pfe",
    stack: ["PHP", "Laravel", "React"],
    summary: "A Laravel project covering sign-in, product management, carts and orders.",
    detail:
      "I connected products, cart items and order records, then built separate interfaces for administration and shopping.",
  },
  {
    name: "Senelo",
    category: "Practice",
    type: "API prototype",
    repo: "senelo",
    stack: ["Java 21", "Spring Boot", "Maven"],
    summary: "A first property-listing endpoint using sample data.",
    detail:
      "The Java controller returns a small list of sample properties from /api/properties. I used this prototype to practice the structure of a Spring Boot API.",
  },
  {
    name: "WordPress course",
    category: "Learning apps",
    type: "Interactive course",
    repo: "worpress",
    demo: "https://worpress.vercel.app/",
    image: "/work/wor.jpg",
    tone: "sand",
    stack: ["React", "JavaScript", "WordPress"],
    summary: "A French learning app with 19 sections, exercises and 41 quiz questions.",
    detail:
      "The course moves from installing WordPress to managing content and exploring WooCommerce. I built a React interface to keep lessons, practice and revision together.",
  },
  {
    name: "Object-oriented programming",
    category: "Learning apps",
    type: "Interactive course",
    repo: "Poo",
    demo: "https://poo-sandy.vercel.app/",
    stack: ["React", "React Router", "Python concepts"],
    summary: "A French course on object modeling and implementing classes in Python.",
    detail:
      "The lesson pages connect concepts with practical exercises and exam preparation. The learning interface itself is built in React.",
  },
  {
    name: "MyWorld",
    category: "Frontend",
    type: "Personal site",
    repo: "MyWorld",
    demo: "https://ismailmarkhi.dev/",
    stack: ["React", "Vite", "Canvas", "Technical SEO"],
    summary: "This portfolio, with prerendered pages and an accessible email draft tool.",
    detail:
      "Each public route has its own HTML and metadata. The contact form prepares messages locally, with keyboard controls and a manual fallback if clipboard access is blocked.",
  },
  {
    name: "React exercises",
    category: "Practice",
    type: "State management",
    repo: "react-practice-projects",
    stack: ["React", "JavaScript"],
    summary: "Three small projects for practicing state changes.",
    detail:
      "A counter, a task list and an expense tracker explore how inputs and list updates change what a user sees.",
  },
  {
    name: "Current time",
    category: "Practice",
    type: "Browser utility",
    repo: "Current-Time",
    stack: ["HTML", "CSS", "JavaScript"],
    summary: "A live clock and date display.",
    detail: "This exercise uses the browser’s time and date functions to keep a clock up to date.",
  },
  {
    name: "Stopwatch",
    category: "Practice",
    type: "Browser utility",
    repo: "StopWatch",
    stack: ["HTML", "CSS", "JavaScript"],
    summary: "A stopwatch with start, stop and reset controls.",
    detail:
      "A timing exercise in handling user input and keeping the display synchronized with elapsed time.",
  },
];

export const skills = [
  [
    "Frontend",
    "Build responsive sites, catalogs and dashboards.",
    "React · JavaScript · TypeScript · Angular · Inertia.js · HTML5 · CSS · Tailwind CSS · Bootstrap · Vite",
    "FeatureShoes",
  ],
  [
    "Backend & data",
    "Model records, build APIs and control who can access each view.",
    "PHP · Laravel · MySQL · SQL · REST APIs · Authentication · Role-based access · MVC",
    "OrderTrack",
  ],
  [
    "Interface design",
    "Plan layouts, interactions and paths from a first visit to an inquiry.",
    "Figma · Responsive design · Keyboard navigation · Form validation · Canvas · Technical SEO",
    "DentalCare",
  ],
  [
    "Delivery & teamwork",
    "Work from a shared backlog, version changes and publish static sites.",
    "Git · GitHub · GitLab · Jira · Agile · Fedora Linux · Vercel · Netlify",
    "MyWorld",
  ],
  [
    "Other tools I’ve used",
    "Coursework, prototypes and tools I’m continuing to practice.",
    "Java · Spring Boot · Node.js · Express · MongoDB · Docker · Python · WordPress",
    "Senelo",
  ],
  [
    "Currently learning",
    "Areas I’m exploring through small projects and independent study.",
    "Next.js · Django · Web security · Testing · CI/CD · AI integration · Automation",
    "React exercises",
  ],
];

export const services = [
  [
    "Business websites",
    "A responsive site that explains your services and gives visitors a clear way to contact you.",
    "Service pages · Mobile navigation · Inquiry forms · SEO metadata",
    "Website or landing page",
    "DentalCare",
  ],
  [
    "Web apps & dashboards",
    "A workspace for your team to search records, update orders and manage access.",
    "React interfaces · Laravel APIs · MySQL data models · User roles",
    "Web application",
    "OrderTrack",
  ],
  [
    "Online catalogs",
    "A storefront where shoppers can browse your products and build a cart.",
    "Product listings · Product details · Filters · Cart interactions",
    "E-commerce interface",
    "FeatureShoes",
  ],
  [
    "Website improvements",
    "Targeted changes to the parts of an existing website that slow visitors down.",
    "Responsive fixes · Accessibility · Page speed · Technical SEO",
    "Website improvements",
    "MyWorld",
  ],
  [
    "Interactive tools",
    "A calculator, planner or live preview that helps visitors make a decision.",
    "Form logic · Live estimates · Mobile controls · Copy and export",
    "Interactive tool",
    "DayDrop Crochet",
  ],
  [
    "API integration",
    "Connect a web interface to product data and order updates.",
    "REST endpoints · Import tools · Data validation · Status updates",
    "API integration",
    "Trailblazer SS",
  ],
];
