export function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-xl text-gray-600">Get to know me better</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* About Text */}
          <div className="lg:col-span-2">
            <p className="text-lg text-gray-600 mb-6">
              I'm a passionate full-stack developer with over 5 years of
              experience creating digital solutions that make a difference. My
              journey began with a curiosity about how things work, which led me
              to discover the world of programming and design.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              I specialize in modern web technologies and enjoy working on
              projects that challenge me to learn and grow. When I'm not coding,
              you can find me exploring new technologies, contributing to
              open-source projects, or sharing knowledge with the developer
              community.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                <h3 className="text-3xl font-bold text-blue-600 mb-2">50+</h3>
                <p className="text-gray-600">Projects Completed</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                <h3 className="text-3xl font-bold text-blue-600 mb-2">5+</h3>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-lg">
                <h3 className="text-3xl font-bold text-blue-600 mb-2">100%</h3>
                <p className="text-gray-600">Client Satisfaction</p>
              </div>
            </div>
          </div>

          {/* About Card */}
          <div className="flex justify-center">
            <div className="w-64 h-64 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white shadow-2xl">
              <i className="fas fa-code text-5xl mb-4"></i>
              <h4 className="text-xl font-semibold mb-2">Clean Code</h4>
              <p className="text-blue-100">
                Writing maintainable and scalable code
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
