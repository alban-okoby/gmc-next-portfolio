import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">About Me</h1>
      
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        <div className="md:w-1/3">
          <div className="relative h-64 w-64 mx-auto">
            <Image
              src="https://avatars.githubusercontent.com/u/77627170?v=4"
              alt="Profile"
              fill
              className="rounded-lg object-cover"
              sizes="256px"
            />
          </div>
        </div>
        
        <div className="md:w-2/3">
          <p className="text-lg mb-4">
            Hello! I'm Alban Okoby, a passionate Full Stack Developer with 5+ years of experience 
            building web applications. I specialize in modern JavaScript frameworks and 
            have a keen eye for clean code and user experience.
          </p>
          <p className="text-lg mb-4">
            My journey started with Computer Science degree, and since then I've worked 
            with various startups and tech companies, helping them build scalable and 
            maintainable applications.
          </p>
        </div>
      </div>

      {/* Experience Timeline */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Experience</h2>
        <div className="space-y-8">
          {[
            {
              company: 'TechCorp',
              role: 'Senior Developer',
              period: '2021 - Present',
              description: 'Led frontend development team, implemented microservices architecture'
            },
            {
              company: 'StartupXYZ',
              role: 'Full Stack Developer',
              period: '2019 - 2021',
              description: 'Built and maintained multiple client projects using React and Node.js'
            }
          ].map((exp, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-6 py-2">
              <h3 className="text-xl font-bold">{exp.role}</h3>
              <p className="text-blue-600">{exp.company} • {exp.period}</p>
              <p className="mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}