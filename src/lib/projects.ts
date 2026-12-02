import type { Locale } from "@/i18n/config";

interface ProjectText {
  tagline: string;
  description: string;
  role: string;
  highlights: string[];
  /** Texto alternativo de cada imagem, na ordem de `images`. */
  alts: string[];
  stack?: string[]; // quando algum item da stack precisa de tradução
}

export interface Project {
  slug: string;
  name: string;
  year: string;
  stack: string[];
  /** Vazio quando o código é de cliente e não é público. */
  repo: string;
  site?: string;
  /** Site com versão por idioma: /en e /es depois do endereço (o português fica na raiz). */
  siteLocalized?: boolean;
  /** Página de venda do produto (vira o botão principal do projeto). */
  store?: string;
  /** Telas reais em /public/img. */
  images: { src: string; width: number; height: number }[];
  tone: "brand" | "ochre" | "stone";
  text: Record<Locale, ProjectText>;
}

export const PROJECTS: Project[] = [
  {
    slug: "veritas",
    name: "Veritas Pro",
    year: "2026",
    stack: ["Agent Skills", "Claude Code", "Next.js", "Vite", "Hono", "Django", "React Native", "TypeScript", "Python"],
    repo: "https://github.com/Caiorhcp/veritas",
    site: "https://veritasdev.vercel.app",
    store: "https://www.agensi.io/skills/veritas-pro-production-blueprints-for-web-mobile",
    images: [
      { src: "/img/veritas-pro-agensi.webp", width: 1440, height: 900 },
      { src: "/img/veritas-inicio.webp", width: 1440, height: 900 },
      { src: "/img/veritas-stacks.webp", width: 1440, height: 900 },
      { src: "/img/veritas-extensao.webp", width: 1440, height: 900 },
      { src: "/img/veritas-skill.webp", width: 1440, height: 900 },
      { src: "/img/veritas-ponytail.webp", width: 1440, height: 900 },
      { src: "/img/veritas-celular.webp", width: 390, height: 844 },
    ],
    tone: "brand",
    text: {
      pt: {
        tagline: "Skill paga que transforma o agente de IA num engenheiro sênior, à venda na Agensi",
        description:
          "O Veritas Pro é uma skill única, vendida na Agensi por US$ 12, com oito módulos em português e inglês: quatro blueprints de produção (Next.js, Vite + React com API em Bun + Hono, Django e React Native com Expo) e quatro módulos especialistas (SEO local, economia de tokens, auditoria de LGPD e cobrança com Stripe). Cada blueprint constrói o projeto completo passo a passo, monta o design system com atomic design, compara decisões de arquitetura e migra código bagunçado sem parar o sistema. Por baixo está o Veritas gratuito e open source: plugin para Claude Code, CLI no npm, extensão para editores e site em três idiomas.",
        role: "Autor: produto pago, módulos, projetos-modelo, plugin, CLI, extensão e site",
        highlights: [
          "Uma skill, oito módulos: o agente lê um roteador curto, escolhe o módulo do pedido e carrega só ele, para ter profundidade sem lotar o contexto.",
          "Quatro projetos-modelo testados de verdade antes de publicar (tipagem, testes e build em todos; lint e testes com Postgres real onde se aplica): Next.js com Better Auth e Drizzle; Vite + Hono com sessão em cookie e OpenAPI gerado dos schemas; Django 6 com HTMX e CSP; Expo com EAS Update.",
          "Design system igual nos quatro: orçamento de cores 60-30-10, escala tipográfica, grade de espaçamento, tema claro e escuro, e átomos, moléculas e organismos com acessibilidade por componente.",
          "Módulos especialistas: auditoria de SEO local com 38 verificações, auditoria de LGPD com mapa de dados e roteiro de incidente na ANPD, Stripe com créditos que nunca são dados ou gastos duas vezes, e um método para medir e cortar desperdício de tokens.",
          "Aprovada na verificação de segurança e na revisão da Agensi; recebimento em USDC pelo Zoneless.",
          "Base gratuita: 25 skills open source em português, cada uma conferida contra a versão da lib que descreve, com 21 testes validando o formato.",
          "Plugin 2.3: instalar o Veritas instala junto o Ponytail, de Dietrich Gebert (MIT), e o Graphify, da Graphify Labs (Apache-2.0), com a skill oficial empacotada sem alterações. A skill mapa-do-codigo diz quando o grafo compensa e quando a busca comum basta.",
          "CLI create-veritas no npm: gera projetos Vite e Next.js que compilam de primeira, com .veritas/, AGENTS.md e CLAUDE.md; init adiciona as convenções a um projeto existente sem tocar no que já está escrito.",
          "Toda pergunta da CLI tem uma flag; num terminal sem ninguém, resposta que falta é erro, nunca um padrão escolhido em silêncio.",
          "Extensão para VS Code, Cursor e Windsurf: escreve as regras no formato nativo de Cursor (.mdc), Copilot, Windsurf, Cline, Roo, Continue, CLAUDE.md, AGENTS.md e GEMINI.md, com painel de skills, projeto novo e comandos do Graphify. Distribuída por download manual do .vsix no site.",
          "Site em Next.js com uma página por skill, lida direto do plugin, busca com a tecla / e versões em português, inglês e espanhol.",
          "Licença MIT, inspirado no Prumo, da St. Joseph Works.",
        ],
        alts: [
          "Página do Veritas Pro na Agensi, com o preço de US$ 12 e o botão de compra",
          "Página inicial do Veritas com o terminal animado criando um projeto",
          "Cartões das convenções por stack no site do Veritas",
          "Página da extensão do Veritas, com o botão para baixar o .vsix e o passo a passo de instalação",
          "Página da skill nextjs no site do Veritas",
          "Seção do Ponytail no site do Veritas, com o crédito ao autor",
          "Site do Veritas no celular",
        ],
      },
      en: {
        tagline: "A paid skill that turns your AI agent into a senior engineer, sold on Agensi",
        description:
          "Veritas Pro is a single skill sold on Agensi for US$ 12, with eight modules in English and Portuguese: four production blueprints (Next.js, Vite + React with a Bun + Hono API, Django, and React Native with Expo) and four specialist modules (local SEO, token economy, LGPD privacy audit and Stripe billing). Each blueprint builds the complete project step by step, sets up a design system with atomic design, weighs architecture decisions and migrates messy code without stopping the system. Underneath is the free, open source Veritas: a Claude Code plugin, a CLI on npm, an editor extension and a website in three languages.",
        role: "Author: paid product, modules, starter projects, plugin, CLI, extension and website",
        highlights: [
          "One skill, eight modules: the agent reads a short router, picks the module the request needs and loads only that, so it gets depth without flooding the context.",
          "Four starter projects tested for real before release (type checks, tests and builds for all; lint and real-Postgres tests where they apply): Next.js with Better Auth and Drizzle; Vite + Hono with cookie sessions and OpenAPI generated from the schemas; Django 6 with HTMX and CSP; Expo with EAS Update.",
          "The same design system method in all four: a 60-30-10 color budget, type scale, spacing grid, light and dark themes, and atoms, molecules and organisms with accessibility per component.",
          "Specialist modules: a 38-check local SEO audit, an LGPD audit with a data map and an ANPD incident playbook, Stripe credits that are never granted or spent twice, and a method to measure and cut token waste.",
          "Passed Agensi's security scan and review; payouts in USDC through Zoneless.",
          "Free foundation: 25 open source skills in Portuguese, each checked against the version of the library it describes, with 21 tests validating the format.",
          "Plugin 2.3: installing Veritas also installs Ponytail, by Dietrich Gebert (MIT), and Graphify, by Graphify Labs (Apache-2.0), whose official skill is packaged unchanged. The mapa-do-codigo skill says when the graph pays off and when plain search is enough.",
          "create-veritas CLI on npm: generates Vite and Next.js projects that build on the first try, with .veritas/, AGENTS.md and CLAUDE.md; init adds the conventions to an existing project without touching what is already written.",
          "Every CLI question has a flag; in a terminal with no one on the other side, a missing answer is an error, never a silently chosen default.",
          "Extension for VS Code, Cursor and Windsurf: writes the rules in the native format of Cursor (.mdc), Copilot, Windsurf, Cline, Roo, Continue, CLAUDE.md, AGENTS.md and GEMINI.md, with a skills panel, new project and Graphify commands. Distributed as a manual .vsix download on the website.",
          "Next.js website with one page per skill, read straight from the plugin, search with the / key and versions in Portuguese, English and Spanish.",
          "MIT license, inspired by Prumo, by St. Joseph Works.",
        ],
        alts: [
          "Veritas Pro page on Agensi, with the US$ 12 price and the buy button",
          "Veritas home page with the animated terminal creating a project",
          "Cards for the per-stack conventions on the Veritas website",
          "Veritas extension page, with the .vsix download button and installation steps",
          "The nextjs skill page on the Veritas website",
          "Ponytail section on the Veritas website, crediting its author",
          "Veritas website on a phone",
        ],
      },
      es: {
        tagline: "Una skill de pago que convierte al agente de IA en un ingeniero sénior, a la venta en Agensi",
        description:
          "Veritas Pro es una sola skill, vendida en Agensi por US$ 12, con ocho módulos en inglés y portugués: cuatro blueprints de producción (Next.js, Vite + React con API en Bun + Hono, Django y React Native con Expo) y cuatro módulos especializados (SEO local, ahorro de tokens, auditoría de LGPD y cobros con Stripe). Cada blueprint construye el proyecto completo paso a paso, arma el design system con atomic design, compara decisiones de arquitectura y migra código desordenado sin detener el sistema. Debajo está Veritas gratuito y open source: plugin para Claude Code, CLI en npm, extensión para editores y sitio en tres idiomas.",
        role: "Autor: producto de pago, módulos, proyectos base, plugin, CLI, extensión y sitio",
        highlights: [
          "Una skill, ocho módulos: el agente lee un enrutador corto, elige el módulo del pedido y carga solo ese, para tener profundidad sin llenar el contexto.",
          "Cuatro proyectos base probados de verdad antes de publicar (tipos, pruebas y build en todos; lint y pruebas con Postgres real donde aplica): Next.js con Better Auth y Drizzle; Vite + Hono con sesión en cookie y OpenAPI generado de los esquemas; Django 6 con HTMX y CSP; Expo con EAS Update.",
          "El mismo método de design system en los cuatro: presupuesto de colores 60-30-10, escala tipográfica, grilla de espaciado, tema claro y oscuro, y átomos, moléculas y organismos con accesibilidad por componente.",
          "Módulos especializados: auditoría de SEO local con 38 verificaciones, auditoría de LGPD con mapa de datos y guía de incidentes ante la ANPD, Stripe con créditos que nunca se otorgan ni se gastan dos veces, y un método para medir y reducir el desperdicio de tokens.",
          "Aprobada en el análisis de seguridad y la revisión de Agensi; cobro en USDC a través de Zoneless.",
          "Base gratuita: 25 skills open source en portugués, cada una revisada contra la versión de la biblioteca que describe, con 21 pruebas que validan el formato.",
          "Plugin 2.3: instalar Veritas instala también Ponytail, de Dietrich Gebert (MIT), y Graphify, de Graphify Labs (Apache-2.0), cuya skill oficial se empaqueta sin cambios. La skill mapa-do-codigo indica cuándo conviene el grafo y cuándo basta la búsqueda común.",
          "CLI create-veritas en npm: genera proyectos Vite y Next.js que compilan a la primera, con .veritas/, AGENTS.md y CLAUDE.md; init agrega las convenciones a un proyecto existente sin tocar lo que ya está escrito.",
          "Cada pregunta de la CLI tiene una flag; en un terminal sin nadie del otro lado, la respuesta que falta es un error, nunca un valor elegido en silencio.",
          "Extensión para VS Code, Cursor y Windsurf: escribe las reglas en el formato nativo de Cursor (.mdc), Copilot, Windsurf, Cline, Roo, Continue, CLAUDE.md, AGENTS.md y GEMINI.md, con panel de skills, proyecto nuevo y comandos de Graphify. Distribuida por descarga manual del .vsix en el sitio.",
          "Sitio en Next.js con una página por skill, leída directo del plugin, búsqueda con la tecla / y versiones en portugués, inglés y español.",
          "Licencia MIT, inspirado en Prumo, de St. Joseph Works.",
        ],
        alts: [
          "Página de Veritas Pro en Agensi, con el precio de US$ 12 y el botón de compra",
          "Página de inicio de Veritas con el terminal animado creando un proyecto",
          "Tarjetas de las convenciones por stack en el sitio de Veritas",
          "Página de la extensión de Veritas, con el botón para descargar el .vsix y el paso a paso de instalación",
          "Página de la skill nextjs en el sitio de Veritas",
          "Sección de Ponytail en el sitio de Veritas, con el crédito a su autor",
          "Sitio de Veritas en el móvil",
        ],
      },
    },
  },
  {
    slug: "vicente-lemos",
    name: "Laboratório Vicente Lemos",
    year: "2026",
    stack: ["Next.js", "React", "SEO local", "LGPD"],
    repo: "",
    site: "https://www.vicentelemos.com",
    images: [
      { src: "/img/vl-inicio.webp", width: 1440, height: 900 },
      { src: "/img/vl-exames.webp", width: 1440, height: 900 },
      { src: "/img/vl-unidades.webp", width: 1440, height: 900 },
      { src: "/img/vl-mais-saude.webp", width: 1440, height: 900 },
      { src: "/img/vl-celular.webp", width: 390, height: 844 },
    ],
    tone: "ochre",
    text: {
      pt: {
        tagline: "Site de uma rede de laboratórios do Cariri",
        description:
          "Feito na Ponto Env, empresa onde trabalho: desenhei e desenvolvi o site inteiro sozinho. Site do Laboratório Vicente Lemos, rede de análises clínicas com 27 unidades no Cariri cearense e no sertão de Pernambuco. Reúne campanhas, catálogo de exames com busca, unidades com horários e filtros, o plano Mais Saúde e o caminho para os laudos online, com SEO local para cada cidade atendida.",
        role: "Site inteiro, do design ao código, feito por mim na Ponto Env",
        highlights: [
          "SEO completo: o site chegou ao 1º lugar do Google em várias pesquisas, inclusive na principal do setor na região, \"laboratórios Cariri\".",
          "Catálogo com busca por nome, sigla ou código entre 1.525 exames, inclusive vários de uma vez.",
          "Página de unidades com filtros por estado, cidade e status: 27 unidades em 16 cidades.",
          "SEO local com metadados de geolocalização e páginas pensadas para cada cidade do Cariri e de Pernambuco.",
          "Banner de privacidade em que o visitante configura ou rejeita os cookies, de acordo com a LGPD.",
          "Carrossel de campanhas com vídeo, adesão ao plano Mais Saúde pelo WhatsApp e formulário de candidatura com envio de currículo.",
          "Tema claro e escuro e layout próprio para celular.",
        ],
        alts: [
          "Página inicial do site do Laboratório Vicente Lemos com o carrossel de campanhas",
          "Catálogo de exames do Laboratório Vicente Lemos com busca por nome, sigla ou código",
          "Página de unidades com filtros por estado, cidade e status e cartões com horários",
          "Seção do plano Mais Saúde com benefícios e botão de adesão",
          "Site do Laboratório Vicente Lemos no celular",
        ],
      },
      en: {
        tagline: "Website for a network of medical labs in northeastern Brazil",
        description:
          "Built at Ponto Env, where I work: I designed and developed the entire website myself. Website for Laboratório Vicente Lemos, a clinical lab network with 27 locations in the Cariri region of Ceará and the backlands of Pernambuco, Brazil. It brings together campaigns, a searchable test catalog, locations with opening hours and filters, the Mais Saúde plan and access to online results, with local SEO for every city served.",
        role: "Entire website, from design to code, built by me at Ponto Env",
        highlights: [
          "Full SEO: the website reached #1 on Google for several searches, including the main one for its field in the region, \"laboratórios Cariri\" (Cariri labs).",
          "Catalog with search by name, abbreviation or code across 1,525 lab tests, including several at once.",
          "Locations page with filters by state, city and status: 27 locations in 16 cities.",
          "Local SEO with geolocation metadata and pages designed for each city in Cariri and Pernambuco.",
          "Privacy banner where visitors can configure or reject cookies, in line with Brazil's data protection law (LGPD).",
          "Campaign carousel with video, Mais Saúde plan sign-up via WhatsApp and a job application form with résumé upload.",
          "Light and dark themes and a dedicated mobile layout.",
        ],
        alts: [
          "Home page of the Laboratório Vicente Lemos website with the campaign carousel",
          "Laboratório Vicente Lemos test catalog with search by name, abbreviation or code",
          "Locations page with filters by state, city and status and cards with opening hours",
          "Mais Saúde plan section with benefits and a sign-up button",
          "Laboratório Vicente Lemos website on a phone",
        ],
        stack: ["Next.js", "React", "Local SEO", "LGPD"],
      },
      es: {
        tagline: "Sitio web de una red de laboratorios del nordeste de Brasil",
        description:
          "Hecho en Ponto Env, la empresa donde trabajo: diseñé y desarrollé todo el sitio yo solo. Sitio web del Laboratório Vicente Lemos, red de análisis clínicos con 27 sedes en la región del Cariri, en Ceará, y en el interior de Pernambuco, Brasil. Reúne campañas, un catálogo de exámenes con buscador, sedes con horarios y filtros, el plan Mais Saúde y el acceso a los resultados en línea, con SEO local para cada ciudad atendida.",
        role: "Sitio completo, del diseño al código, hecho por mí en Ponto Env",
        highlights: [
          "SEO completo: el sitio llegó al 1.er lugar de Google en varias búsquedas, incluida la principal del sector en la región, \"laboratórios Cariri\" (laboratorios Cariri).",
          "Catálogo con búsqueda por nombre, sigla o código entre 1.525 exámenes, incluso varios a la vez.",
          "Página de sedes con filtros por estado, ciudad y estado de atención: 27 sedes en 16 ciudades.",
          "SEO local con metadatos de geolocalización y páginas pensadas para cada ciudad del Cariri y de Pernambuco.",
          "Banner de privacidad en el que el visitante configura o rechaza las cookies, conforme a la ley brasileña de protección de datos (LGPD).",
          "Carrusel de campañas con video, adhesión al plan Mais Saúde por WhatsApp y formulario de postulación con envío de currículum.",
          "Tema claro y oscuro y diseño propio para móvil.",
        ],
        alts: [
          "Página de inicio del sitio del Laboratório Vicente Lemos con el carrusel de campañas",
          "Catálogo de exámenes del Laboratório Vicente Lemos con búsqueda por nombre, sigla o código",
          "Página de sedes con filtros por estado, ciudad y estado de atención y tarjetas con horarios",
          "Sección del plan Mais Saúde con beneficios y botón de adhesión",
          "Sitio del Laboratório Vicente Lemos en el móvil",
        ],
        stack: ["Next.js", "React", "SEO local", "LGPD"],
      },
    },
  },
  {
    slug: "sapo",
    name: "S.A.P.O.",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Python", "scikit-learn", "Tailwind CSS", "Vercel"],
    repo: "https://github.com/Caiorhcp/sapo-juridico",
    site: "https://sapo-juridico.vercel.app",
    siteLocalized: true,
    images: [
      { src: "/img/sapo-landing.webp", width: 1440, height: 900 },
      { src: "/img/sapo-inicio.webp", width: 1100, height: 1375 },
      { src: "/img/sapo-ficha.webp", width: 1100, height: 1375 },
      { src: "/img/sapo-escuro.webp", width: 1100, height: 1375 },
    ],
    tone: "brand",
    text: {
      pt: {
        tagline: "IA jurídica que roda inteira no navegador",
        description:
          "Sistema de Análise de Peças Offline: lê peças processuais em PDF, classifica o documento, monta a ficha do processo, calcula prazos em dias úteis, anonimiza dados pessoais pela LGPD e consulta o andamento no Datajud do CNJ, sem enviar o arquivo a nenhum servidor. A página de apresentação fica na raiz, em português, inglês e espanhol; o analisador, em /analisar.",
        role: "Projeto pessoal: do treino do modelo ao deploy",
        highlights: [
          "Modelo treinado com 149 mil páginas reais de processos do STF (dataset VICTOR).",
          "F1 macro de 78,2 no teste, acima dos 76,3 do melhor modelo publicado no artigo original.",
          "Inferência reescrita em TypeScript, com teste de paridade contra o scikit-learn.",
          "Página de apresentação em três idiomas com SEO completo: hreflang, dados estruturados (SoftwareApplication e FAQPage), imagem de compartilhamento por idioma e sitemap; um link abre o analisador já com um documento de exemplo.",
          "Campo do número CNJ com máscara enquanto se digita, recuperação dos zeros à esquerda conferida pelo dígito verificador e mensagens de erro em linguagem simples.",
          "Consulta ao Datajud que espera até cerca de 2 minutos, tenta de novo sozinha, mostra os segundos passados e guarda a resposta por 1 hora.",
          "Prazos do CPC em dias úteis, com feriados nacionais e recesso forense.",
          "Funciona offline depois da primeira visita, com service worker.",
          "86 testes automatizados rodando no GitHub Actions.",
        ],
        alts: [
          "Página de apresentação do S.A.P.O. com o título, os botões para analisar uma peça ou testar com um exemplo e a ficha do processo ao lado",
          "Tela do analisador do S.A.P.O. com a área para enviar PDFs e a consulta ao Datajud",
          "Ficha do processo gerada pelo S.A.P.O.: partes, dispositivo, pedidos e prazos",
          "Ficha do processo do S.A.P.O. no tema escuro",
        ],
      },
      en: {
        tagline: "Legal AI that runs entirely in the browser",
        description:
          "S.A.P.O. (Offline Legal Document Analysis System) reads Brazilian court filings in PDF, classifies the document, builds a case summary sheet, computes deadlines in business days, anonymizes personal data under Brazil's LGPD and checks the case status in the CNJ's Datajud API, without sending the file to any server. The landing page sits at the root, in Portuguese, English and Spanish; the analyzer lives at /analisar.",
        role: "Personal project: from model training to deployment",
        highlights: [
          "Model trained on 149,000 real pages from Brazilian Supreme Court cases (VICTOR dataset).",
          "Macro F1 of 78.2 on the test set, above the 76.3 of the best model in the original paper.",
          "Inference rewritten in TypeScript, with a parity test against scikit-learn.",
          "Landing page in three languages with full SEO: hreflang, structured data (SoftwareApplication and FAQPage), a share image per language and a sitemap; one link opens the analyzer with a sample document already loaded.",
          "Case number (CNJ) field with an as-you-type mask, recovery of lost leading zeros confirmed by the check digit, and plain-language error messages.",
          "Datajud lookup that waits up to about 2 minutes, retries on its own, shows the elapsed seconds and keeps the answer for 1 hour.",
          "Civil procedure deadlines in business days, with national holidays and court recess.",
          "Works offline after the first visit, thanks to a service worker.",
          "86 automated tests running on GitHub Actions.",
        ],
        alts: [
          "S.A.P.O. landing page with the headline, buttons to analyze a filing or try a sample, and the case summary sheet beside them",
          "S.A.P.O. analyzer screen with the PDF upload area and the Datajud lookup",
          "Case summary sheet generated by S.A.P.O.: parties, ruling, requests and deadlines",
          "S.A.P.O. case summary sheet in dark theme",
        ],
      },
      es: {
        tagline: "IA jurídica que funciona por completo en el navegador",
        description:
          "S.A.P.O. (Sistema de Análisis de Escritos Offline) lee escritos procesales brasileños en PDF, clasifica el documento, arma la ficha del proceso, calcula plazos en días hábiles, anonimiza datos personales según la LGPD de Brasil y consulta el estado del caso en la API Datajud del CNJ, sin enviar el archivo a ningún servidor. La página de presentación está en la raíz, en portugués, inglés y español; el analizador, en /analisar.",
        role: "Proyecto personal: del entrenamiento del modelo al despliegue",
        highlights: [
          "Modelo entrenado con 149 mil páginas reales de procesos del Supremo Tribunal Federal de Brasil (dataset VICTOR).",
          "F1 macro de 78,2 en la prueba, por encima del 76,3 del mejor modelo publicado en el artículo original.",
          "Inferencia reescrita en TypeScript, con prueba de paridad contra scikit-learn.",
          "Página de presentación en tres idiomas con SEO completo: hreflang, datos estructurados (SoftwareApplication y FAQPage), imagen para compartir por idioma y sitemap; un enlace abre el analizador con un documento de ejemplo ya cargado.",
          "Campo del número de proceso (CNJ) con máscara mientras se escribe, recuperación de los ceros a la izquierda confirmada por el dígito verificador y mensajes de error en lenguaje sencillo.",
          "Consulta a Datajud que espera hasta unos 2 minutos, reintenta sola, muestra los segundos transcurridos y guarda la respuesta durante 1 hora.",
          "Plazos procesales en días hábiles, con feriados nacionales y receso judicial.",
          "Funciona sin conexión después de la primera visita, gracias a un service worker.",
          "86 pruebas automatizadas en GitHub Actions.",
        ],
        alts: [
          "Página de presentación de S.A.P.O. con el título, los botones para analizar un escrito o probar con un ejemplo y la ficha del proceso al lado",
          "Pantalla del analizador de S.A.P.O. con el área para subir PDFs y la consulta a Datajud",
          "Ficha del proceso generada por S.A.P.O.: partes, resolución, pedidos y plazos",
          "Ficha del proceso de S.A.P.O. en tema oscuro",
        ],
      },
    },
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

/** Endereço do site do projeto no idioma da página (português na raiz). */
export const siteFor = (p: Project, lang: Locale) =>
  p.site && p.siteLocalized && lang !== "pt" ? `${p.site}/${lang}` : p.site;
