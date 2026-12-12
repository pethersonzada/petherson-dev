import { projectsWithPublicCi } from "../data/publicCi.mjs";

export default function PublicCiEvidence({ projects, en = false }) {
  const runs = projectsWithPublicCi(projects);
  if (!runs.length) return null;

  return (
    <section id="ci-publico" aria-labelledby="ci-title">
      <h2 id="ci-title">{en ? "Public CI evidence" : "Evidências de CI público"}</h2>
      <ul className="project-ci-links">
        {runs.map(({ slug, name, url }) => (
          <li key={slug}><a href={url} className="textlink">{name}</a></li>
        ))}
      </ul>
    </section>
  );
}
