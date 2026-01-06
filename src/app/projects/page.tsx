import ProjectCard from '../components/ProjectCard';
import { getProjects } from '../../../lib/data';

export default async function ProjectsPage() {
  const projects = await getProjects()
  
  return (
    <div>
      <h1 className="text-4xl font-bold mb-2">My Projects</h1>
      <p className="text-gray-600 mb-8">
        A collection of projects I've built to showcase my skills and experience.
      </p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project:any) => (
          <ProjectCard
            key={project.id}
            {...project}
          />
        ))}
      </div>
    </div>
  )
}