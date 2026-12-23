import { projects, type Project } from './projects'
import { services } from './services'
export const bySlug = new Map(projects.map((p) => [p.slug, p]))
export const projectPath = (p: Project) => '/projects/' + p.slug
const patterns: Record<string, RegExp> = {
  geological: /проб|документац|маршрут|геохим|штуф/i,
  geophysics: /каротаж|инклинометр|геофиз/i,
  drilling: /бур/i,
  mining: /проходк|горнопроход/i,
  survey: /геодез/i,
  lab: /аналитич|петрограф/i,
  ecology: /эколог|проб почв/i,
}
export const workTypes = services.filter((s) => patterns[s.href.split('/')[2]])
export const related = (p: Project) =>
  workTypes.filter((s) => p.works.some((w) => patterns[s.href.split('/')[2]].test(w)))
export function years(p: Project) {
  const [first, end = first] = p.year.split(/[–-]/).map(Number)
  return Array.from({ length: end - first + 1 }, (_, i) => String(i + first))
}
