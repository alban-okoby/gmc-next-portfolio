// Server-side data fetching
export async function getProjects() {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 100))
  
  return [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with payment integration.',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'MongoDB'],
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLPKOFIw_zXFkakFM0WExgprk4azxaK04I5Q&s',
      liveUrl: 'https://demo.example.com',
      codeUrl: 'https://github.com/username/project1'
    },
    {
      id: '2',
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates.',
      technologies: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
      imageUrl: 'https://www.proofhub.com/articles/wp-content/uploads/2024/08/Task-table-view.jpg',
      liveUrl: 'https://tasks.example.com',
      codeUrl: 'https://github.com/username/project2'
    },
    {
      id: '3',
      title: 'Weather Dashboard',
      description: 'Real-time weather forecasting application with map integration.',
      technologies: ['React', 'Chart.js', 'Weather API', 'Leaflet'],
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDeL99KonlciiNnLyLSrpBl2pfsuC0tcrxZA&s',
      liveUrl: 'https://weather.example.com',
      codeUrl: 'https://github.com/username/project3'
    }
  ]
}