import Image from 'next/image'
import ProjectCard from './components/ProjectCard'
import { getProjects } from '../../lib/data'

export default async function HomePage() {
  const projects = await getProjects()
  
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hi, I'm <span className="text-blue-600">Alban Okoby</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-600 mb-6">
              Full Stack Developer
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              I build exceptional digital experiences that are fast, accessible, 
              visually appealing, and responsive.
            </p>
            <div className="flex space-x-4">
              <a 
                href="/contact" 
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Get In Touch
              </a>
              <a 
                href="/projects" 
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>
          
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <Image
                src="https://avatars.githubusercontent.com/u/77627170?v=4"
                alt="Profile Picture"
                fill
                className="rounded-full object-cover border-4 border-white shadow-xl"
                sizes="(max-width: 768px) 256px, 320px"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">My Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'MongoDB', 'AWS', 'Docker'].map((skill) => (
            <div 
              key={skill} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold">{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-12">
        <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, 3).map((project:any) => (
            <ProjectCard
              key={project.id}
              {...project}
            />
          ))}
        </div>
        <div className="text-center mt-8">
          <a 
            href="/projects" 
            className="inline-block px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            View All Projects
          </a>
        </div>
      </section>
    </>
  )
}