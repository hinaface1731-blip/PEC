import { ProjectPage, projectMeta, projectParams, type Params } from '@/lib/project-page'
export function generateStaticParams() {
  return projectParams()
}
export function generateMetadata(props: Params) {
  return projectMeta(props, 'en')
}
export default ProjectPage
