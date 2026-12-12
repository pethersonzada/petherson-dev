const githubActionsRun = /^https:\/\/github\.com\/[^/]+\/[^/]+\/actions\/runs\/\d+(?:[/?#]|$)/;

export function projectsWithPublicCi(projects) {
  return projects.flatMap(project => {
    const run = project.links.find(([, url]) => githubActionsRun.test(url));
    return run ? [{ slug: project.slug, name: project.name, url: run[1] }] : [];
  });
}
