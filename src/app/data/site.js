export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://petherson.dev").origin;
export const origin = SITE_URL;
export function pageMeta(title, description, path) {
  const en = path === "/en" || path.startsWith("/en/");
  const pt = en ? (path.slice(3) || "/") : path;
  const english = pt === "/" ? "/en" : "/en" + pt;
  const url = new URL(path, origin).href;
  const image = origin + "/social.png";
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: {"pt-BR":origin+pt,"en":origin+english,"x-default":origin+pt} },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: en ? "en_US" : "pt_BR",
      alternateLocale: [en ? "pt_BR" : "en_US"],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: en ? "Miguel Petherson, full-stack development" : "Miguel Petherson, desenvolvimento fullstack",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
