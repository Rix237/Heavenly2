export interface PageSeoMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  image: string;
  imageAlt: string;
  pathWithQuery: string;
}

export const SITE_DEFAULT_ORIGIN = "https://heavenly-tech.com";

export const DEFAULT_OG_IMAGE =
  "https://ik.imagekit.io/t0vanxkvk/Thumbnail/Artboard%203@2x-100.jpg?updatedAt=1788368242030";

export const BTP_OG_IMAGE =
  "https://ik.imagekit.io/t0vanxkvk/Heavenly/Blueprint-to-villa%20corporate%20preview%20bannerde.webp?tr=f-jpg,w-1200,h-630,c-at_max,q-85&updatedAt=1796823661060";

/**
 * Résout les métadonnées SEO & OpenGraph (aperçu WhatsApp / Facebook / LinkedIn / X)
 * en fonction de la route et des paramètres d'URL (ex: /services?pole=btp).
 */
export function resolvePageSeoMeta(pathname: string, search: string = ""): PageSeoMeta {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const pole = params.get("pole");

  if (cleanPath === "/btp" || (cleanPath === "/services" && pole === "btp")) {
    return {
      title: "Bâtiments & Travaux Publics (BTP) | Heavenly Technologies",
      description:
        "Architecture 2D/3D, construction clé en main, génie civil, rénovation et suivi de chantier. Confiez vos projets BTP à Heavenly Technologies au Cameroun.",
      ogTitle: "Bâtiments & Travaux Publics (BTP) | Heavenly Technologies",
      ogDescription:
        "Architecture 2D/3D, construction de bâtiments, travaux publics, rénovation et maîtrise d'œuvre clé en main par Heavenly Technologies.",
      image: BTP_OG_IMAGE,
      imageAlt: "Heavenly Technologies — Pôle Bâtiments et Travaux Publics (Architecture, Construction et Génie Civil)",
      pathWithQuery: cleanPath === "/btp" ? "/btp" : "/services?pole=btp",
    };
  }

  if (cleanPath === "/services") {
    return {
      title: "Services Informatique & Télécoms | Heavenly Technologies",
      description:
        "Réseaux d'entreprise, serveurs, cybersécurité, développement logiciel, IoT et fourniture Internet haut débit par Heavenly Technologies à Bafoussam.",
      ogTitle: "Services Informatique & Télécoms | Heavenly Technologies",
      ogDescription:
        "Réseaux, serveurs, audit cybersécurité, développement sur mesure et solutions IoT pour propulser votre entreprise.",
      image: DEFAULT_OG_IMAGE,
      imageAlt: "Heavenly Technologies — Services Informatique et Télécoms",
      pathWithQuery: pole === "it" ? "/services?pole=it" : "/services",
    };
  }

  if (cleanPath === "/wifi-zone") {
    return {
      title: "Installation Wi-Fi Zone & Internet | Heavenly Technologies",
      description:
        "Déployez votre business Wi-Fi Zone rentable et sécurisé avec portail captif, tickets et matériel haute portée installé par Heavenly Technologies.",
      ogTitle: "Solutions Wi-Fi Zone clé en main | Heavenly Technologies",
      ogDescription:
        "Installation complète de réseaux Wi-Fi Zone haute portée avec gestion de tickets et couverture optimisée.",
      image: DEFAULT_OG_IMAGE,
      imageAlt: "Heavenly Technologies — Installation Wi-Fi Zone",
      pathWithQuery: "/wifi-zone",
    };
  }

  if (cleanPath === "/contact") {
    return {
      title: "Contact & Demande de Devis | Heavenly Technologies",
      description:
        "Contactez Heavenly Technologies à Bafoussam pour vos projets de sécurité électronique, réseaux informatiques, Wi-Fi Zone ou bâtiments & travaux publics.",
      ogTitle: "Contactez Heavenly Technologies | Devis IT & BTP",
      ogDescription:
        "Discutez de votre projet informatique, sécurité électronique ou BTP directement avec notre équipe technique.",
      image: DEFAULT_OG_IMAGE,
      imageAlt: "Heavenly Technologies — Contact et Devis",
      pathWithQuery: "/contact",
    };
  }

  return {
    title: "Heavenly Technologies | Sécurité Électronique, Réseaux, Wi-Fi Zone & BTP",
    description:
      "Heavenly Technologies : Expert en vidéosurveillance, sécurité électronique, réseaux informatiques, Wi-Fi Zone, énergie solaire et Bâtiments & Travaux Publics au Cameroun.",
    ogTitle: "Heavenly Technologies | Excellence Technologique & BTP",
    ogDescription:
      "Solutions complètes en vidéosurveillance intelligente, infrastructures réseaux, Wi-Fi Zone, énergie solaire et bâtiments & travaux publics.",
    image: DEFAULT_OG_IMAGE,
    imageAlt: "Heavenly Technologies — Excellence Technologique et BTP",
    pathWithQuery: "/",
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function replaceMetaByAttr(
  html: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string
): string {
  const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const safeContent = escapeHtmlAttr(content);
  const regex = new RegExp(
    `<meta\\s+${attrName}=(?:"${escapedAttr}"|'${escapedAttr}')\\s+content=(?:"[^"]*"|'[^']*')\\s*/?>`,
    "i"
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${safeContent}" />`;

  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace("</head>", `    ${replacement}\n  </head>`);
}

/**
 * Injecte dynamiquement les balises title, description, canonical, OpenGraph et Twitter
 * dans le HTML renvoyé par le serveur afin que WhatsApp et les réseaux sociaux affichent
 * la bonne image et le bon texte descriptif selon la page partagée.
 */
export function injectSeoMetaIntoHtml(
  html: string,
  meta: PageSeoMeta,
  origin: string = SITE_DEFAULT_ORIGIN
): string {
  const normalizedOrigin = origin.replace(/\/+$/, "");
  const fullUrl = `${normalizedOrigin}${meta.pathWithQuery}`;

  let output = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`
  );

  output = output.replace(
    /<link\s+rel=(?:"canonical"|'canonical')\s+href=(?:"[^"]*"|'[^']*')\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(fullUrl)}" />`
  );

  output = replaceMetaByAttr(output, "name", "description", meta.description);

  output = replaceMetaByAttr(output, "property", "og:url", fullUrl);
  output = replaceMetaByAttr(output, "property", "og:title", meta.ogTitle);
  output = replaceMetaByAttr(output, "property", "og:description", meta.ogDescription);

  const safeImage = escapeHtmlAttr(meta.image);
  const safeAlt = escapeHtmlAttr(meta.imageAlt);
  const ogImageBlock = [
    `<meta property="og:image" content="${safeImage}" />`,
    `    <meta property="og:image:secure_url" content="${safeImage}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${safeAlt}" />`,
  ].join("\n");

  const ogImageRegex =
    /<meta\s+property=(?:"og:image"|'og:image')\s+content=(?:"[^"]*"|'[^']*')\s*\/?>/i;
  if (ogImageRegex.test(output)) {
    output = output.replace(ogImageRegex, ogImageBlock);
  } else {
    output = output.replace("</head>", `    ${ogImageBlock}\n  </head>`);
  }

  output = replaceMetaByAttr(output, "name", "twitter:url", fullUrl);
  output = replaceMetaByAttr(output, "name", "twitter:title", meta.ogTitle);
  output = replaceMetaByAttr(output, "name", "twitter:description", meta.ogDescription);
  output = replaceMetaByAttr(output, "name", "twitter:image", meta.image);

  return output;
}
