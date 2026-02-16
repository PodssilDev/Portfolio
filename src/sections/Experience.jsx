const experiences = [
  {
    period: "2024 - Present",
    role: "Adjunct Professor - Programming Fundamentals for Engineering",
    company: "Facultad de Ingeniería USACH",
    description:
      "I am an Adjunct Professor of Programming Fundamentals for Engineering at Facultad de Ingeniería of Universidad de Santiago de Chile. I am dedicated to introducing students of different Engineering fields to the world of programming in the Python programming language, teaching important programming concepts",
    technologies: ["Python", "Git", "Jupyter"],
    current: true,
  },
  {
    period: "2022 - 2025",
    role: "Teaching assistant",
    company: "Departamento de Ingeniería Informática USACH",
    description:
      "Support in courses such as IT Service Management (ITIL), Computer Fundamentals (algorithms, abstract machines, Python), Techniques / Methods of Software Engineering (architectures, Java, MySQL, ReactJS, Docker, AWS), Computer Statistics (R), and Programming Fundamentals (Python). Design of practical materials, support in laboratories and assessments, strengthening technical skills.",
    technologies: [
      "Python",
      "Git",
      "R",
      "Java",
      "HTML",
      "CSS",
      "JavaScript",
      "Spring Boot",
      "ReactJS",
      "MySQL",
      "Docker",
      "Kubernetes",
      "Jira",
      "Jupyter",
      "SonarQube",
      "Jenkins",
      "Terraform",
      "AWS",
      "Digital Ocean",
      "NGINX",
    ],
    current: false,
  },
  {
    period: "2023 - 2023",
    role: "Product Owner & Full Stack Developer",
    company: "Atento Dent",
    description:
      "Using the Scrum methodology and together with a team of 3 people, a patient tracking platform is developed for Clínica Dental Atento Dent. The platform has various functions (check the projects section!) and is available locally to the clinic. The application is Dockerized using docker-compose.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "ReactJS",
      "Java",
      "Spring Boot",
      "MySQL",
      "JWT",
      "Docker",
      "Jenkins",
      "SonarQube",
      "OWASP ZAP",
      "NGINX",
      "Terraform",
      "AWS",
    ],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Experiences
          </span>
        </div>
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {experience.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>
                <div
                  className={`pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {experience.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">
                      {experience.role}
                    </h3>
                    <p className="text-muted-foreground">
                      {experience.company}
                    </p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {experience.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}
                    >
                      {experience.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
