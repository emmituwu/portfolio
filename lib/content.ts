// Todo el texto de la página, en los dos idiomas. Para cambiar algo, se edita acá.

export type Lang = "es" | "en";

export const EMAIL = "emmajazseo@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/emma-seo-98b043336/";
export const GITHUB = "https://github.com/emmituwu";

const shot = (name: string) => `/img/${name}.webp`;

const es = {
  meta: {
    title: "Emma Seo, desarrolladora frontend",
    description: "Portfolio de Emma Seo, desarrolladora frontend en Buenos Aires. Angular, React y TypeScript.",
  },
  skip: "Ir al contenido",
  nav: { projects: "Proyectos", experience: "Experiencia", contact: "Contacto" },
  other: { label: "English", short: "EN", href: "/en" },
  hero: {
    title: "Hola, soy Emma",
    text: "Soy desarrolladora frontend en Buenos Aires. Trabajo con Angular en los sistemas internos del Hospital Alemán y hago mis propios proyectos con React y Next.js.",
    projects: "Ver proyectos",
    cv: "Descargar CV",
    cvHref: "/cv/Emma_Seo_CV_ES.pdf",
    bow: "Volver a atar el moño",
  },
  projects: { title: "Proyectos", demo: "Ver online", code: "Ver código" },
  wishly: {
    name: "Wishly",
    kind: "Proyecto final de Ingeniería en Informática",
    text: "Una wishlist para guardar productos de distintas tiendas pegando el link. Revisa los precios todos los días, avisa cuando bajan y deja que tus amigos reserven regalos sin que te enteres.",
    href: "https://mywishly.vercel.app",
    tabsLabel: "Pantallas de Wishly",
    tabs: [
      { id: "listas", label: "Listas", desktop: shot("wishly-inicio"), mobile: shot("wishly-movil-inicio"), alt: "Inicio de Wishly con las listas guardadas" },
      { id: "precios", label: "Precios", desktop: shot("wishly-producto"), mobile: shot("wishly-movil-producto"), alt: "Un producto en Wishly con su precio y el análisis del descuento" },
      { id: "avisos", label: "Avisos", desktop: shot("wishly-avisos"), mobile: shot("wishly-movil-lista"), alt: "Avisos de productos que bajaron de precio" },
    ],
    details: [
      { title: "Lee el link", text: "El servidor busca el nombre, la foto y el precio en los datos que publica cada tienda." },
      { title: "Revisa los descuentos", text: "Compara el precio tachado con el más bajo de los 30 días anteriores y dice si la rebaja es real o está inflada." },
      { title: "Guarda el secreto", text: "Los permisos están en la base de datos, así que quien recibe el regalo no puede ver quién lo reservó." },
    ],
    stack: "Next.js, React, TypeScript, Tailwind CSS y Supabase",
  },
  more: [
    {
      name: "StoreIt",
      text: "Un clon de Google Drive para subir, buscar, ordenar y compartir archivos. Se entra con un código que llega por mail.",
      stack: "Next.js, TypeScript, Tailwind CSS y Appwrite",
      image: shot("storeit"),
      alt: "Pantalla de ingreso de StoreIt",
      demo: "https://drive-clone-one-orpin.vercel.app" as string | null,
      code: `${GITHUB}/drive_clone`,
    },
    {
      name: "Recetas con IA",
      text: "Escribís los ingredientes que tenés y te arma una receta. Si la IA falla, muestra una de respaldo.",
      stack: "React, Python, FastAPI, PostgreSQL y la API de OpenAI",
      image: shot("recetas"),
      alt: "Recomendador de recetas con una receta en pantalla",
      demo: null,
      code: `${GITHUB}/cocina`,
    },
  ],
  experience: {
    title: "Experiencia",
    jobs: [
      { when: "Jun 2025 – hoy", role: "Pasante en desarrollo frontend", where: "Hospital Alemán", text: "Desarrollo pantallas y mantengo sistemas internos con Angular y TypeScript: gestión administrativa, residencias médicas, formularios y componentes reutilizables." },
      { when: "Jul 2025 – ago 2026", role: "Customer Success", where: "Hariaz, plataforma de agentes de IA", text: "Relevé lo que necesitaban los clientes, ajusté los prompts de los agentes, probé las respuestas y pasé los problemas al equipo técnico." },
      { when: "2022 – feb 2027", role: "Ingeniería en Informática", where: "Universidad de Belgrano", text: "Estoy en el último año. En 2024 obtuve el título intermedio de Analista en Sistemas." },
    ],
    skillsTitle: "Con qué trabajo",
    skills: [
      { name: "Frontend", list: "Angular, React, Next.js, TypeScript, JavaScript, HTML, SCSS, Tailwind CSS" },
      { name: "Datos", list: "APIs REST, MySQL, Supabase y lo básico de PostgreSQL, Node.js y Python" },
      { name: "Herramientas", list: "Git, GitHub, npm, Lighthouse, Vercel" },
      { name: "Idiomas", list: "Español nativo, inglés avanzado, coreano básico" },
    ],
  },
  contact: {
    title: "¿Hablamos?",
    text: "Si buscás una desarrolladora frontend, escribime.",
    copy: "Copiar mail",
    copied: "Copiado",
  },
};

export type Content = typeof es;

const en: Content = {
  meta: {
    title: "Emma Seo, frontend developer",
    description: "Portfolio of Emma Seo, a frontend developer in Buenos Aires. Angular, React and TypeScript.",
  },
  skip: "Skip to content",
  nav: { projects: "Projects", experience: "Experience", contact: "Contact" },
  other: { label: "Español", short: "ES", href: "/" },
  hero: {
    title: "Hi, I’m Emma",
    text: "I’m a frontend developer in Buenos Aires. I work with Angular on Hospital Alemán’s internal systems and build my own projects with React and Next.js.",
    projects: "See projects",
    cv: "Download résumé",
    cvHref: "/cv/Emma_Seo_Resume_EN.pdf",
    bow: "Tie the bow again",
  },
  projects: { title: "Projects", demo: "View live", code: "View code" },
  wishly: {
    ...es.wishly,
    kind: "Informatics Engineering final project",
    text: "A wishlist that saves products from different stores when you paste a link. It checks prices every day, tells you when they drop and lets friends reserve gifts without you finding out.",
    tabsLabel: "Wishly screens",
    tabs: [
      { ...es.wishly.tabs[0], label: "Lists", alt: "Wishly home with saved lists" },
      { ...es.wishly.tabs[1], label: "Prices", alt: "A product in Wishly with its price and discount check" },
      { ...es.wishly.tabs[2], label: "Alerts", alt: "Alerts for products whose price dropped" },
    ],
    details: [
      { title: "Reads the link", text: "The server finds the name, photo and price in the data each store publishes." },
      { title: "Checks discounts", text: "It compares the crossed-out price with the lowest one in the previous 30 days and says if the sale is real or inflated." },
      { title: "Keeps the secret", text: "Permissions live in the database, so the person getting the gift can’t see who reserved it." },
    ],
    stack: "Next.js, React, TypeScript, Tailwind CSS and Supabase",
  },
  more: [
    { ...es.more[0], text: "A Google Drive clone to upload, search, sort and share files. You sign in with a code sent by email.", stack: "Next.js, TypeScript, Tailwind CSS and Appwrite", alt: "StoreIt sign-in screen" },
    { ...es.more[1], name: "AI recipes", text: "Type the ingredients you have and get a recipe. If the AI fails, it shows a backup one.", stack: "React, Python, FastAPI, PostgreSQL and the OpenAI API", alt: "Recipe recommender showing a recipe" },
  ],
  experience: {
    title: "Experience",
    jobs: [
      { when: "Jun 2025 – now", role: "Frontend development intern", where: "Hospital Alemán", text: "I build screens and maintain internal systems with Angular and TypeScript: administration, medical residencies, forms and reusable components." },
      { when: "Jul 2025 – Aug 2026", role: "Customer Success", where: "Hariaz, AI agent platform", text: "I gathered what clients needed, refined the agents’ prompts, tested their answers and passed issues to the technical team." },
      { when: "2022 – Feb 2027", role: "Informatics Engineering", where: "Universidad de Belgrano", text: "I’m in my final year. In 2024 I earned the intermediate degree, Systems Analyst." },
    ],
    skillsTitle: "What I work with",
    skills: [
      { name: "Frontend", list: "Angular, React, Next.js, TypeScript, JavaScript, HTML, SCSS, Tailwind CSS" },
      { name: "Data", list: "REST APIs, MySQL, Supabase and the basics of PostgreSQL, Node.js and Python" },
      { name: "Tools", list: "Git, GitHub, npm, Lighthouse, Vercel" },
      { name: "Languages", list: "Native Spanish, advanced English, basic Korean" },
    ],
  },
  contact: {
    title: "Let’s talk",
    text: "If you’re looking for a frontend developer, write to me.",
    copy: "Copy email",
    copied: "Copied",
  },
};

export const content = { es, en };
