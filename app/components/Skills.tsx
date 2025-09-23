export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", icon: "fab fa-html5", level: 95 },
        { name: "CSS3", icon: "fab fa-css3-alt", level: 90 },
        { name: "JavaScript", icon: "fab fa-js-square", level: 85 },
        { name: "React", icon: "fab fa-react", level: 80 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: "fab fa-node-js", level: 85 },
        { name: "Python", icon: "fab fa-python", level: 75 },
        { name: "MongoDB", icon: "fas fa-database", level: 80 },
        { name: "Express", icon: "fas fa-server", level: 85 },
      ],
    },
    {
      title: "Tools & Design",
      skills: [
        { name: "Git", icon: "fab fa-git-alt", level: 90 },
        { name: "Figma", icon: "fab fa-figma", level: 75 },
        { name: "Docker", icon: "fab fa-docker", level: 70 },
        { name: "AWS", icon: "fas fa-cloud", level: 65 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-xl text-gray-600">
            Tools and technologies I work with
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold text-center mb-6 text-gray-900">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center gap-4">
                    <i
                      className={`${skill.icon} text-2xl text-blue-600 w-8`}
                    ></i>
                    <span className="font-medium text-gray-700 min-w-20">
                      {skill.name}
                    </span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
