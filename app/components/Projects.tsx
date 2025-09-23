export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
      image: "/project1-ecommerce.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveLink: "#",
      codeLink: "#",
    },
    {
      title: "Task Management App",
      description:
        "A responsive task management application with real-time collaboration features. Built with modern web technologies and clean UI design.",
      image: "/project2-taskapp.jpg",
      technologies: ["Vue.js", "Firebase", "CSS Grid", "PWA"],
      liveLink: "#",
      codeLink: "#",
    },
    {
      title: "Analytics Dashboard",
      description:
        "A comprehensive analytics dashboard with interactive charts and real-time data visualization. Designed for business intelligence.",
      image: "/project3-analytics.jpg",
      technologies: ["React", "D3.js", "Python", "PostgreSQL"],
      liveLink: "#",
      codeLink: "#",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600">Some of my recent work</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-blue-600 text-sm font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.liveLink}
                    className="flex items-center gap-2 text-blue-600 font-medium hover:text-purple-600 transition-colors"
                  >
                    <i className="fas fa-external-link-alt"></i>
                    Live Demo
                  </a>
                  <a
                    href={project.codeLink}
                    className="flex items-center gap-2 text-blue-600 font-medium hover:text-purple-600 transition-colors"
                  >
                    <i className="fab fa-github"></i>
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
