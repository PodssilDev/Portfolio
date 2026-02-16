import { Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Spring TODO Monolithic App",
    description:
      "A web application designed to help users manage daily tasks efficiently. It allows creating tasks with a name and description, marking them as completed or pending, editing their information, and updating their status at any time. Users can also delete tasks they no longer need, providing a simple and intuitive way to organize responsibilities and keep track of progress through a clean web interface.",
    image: "/projects/P1.gif",
    tags: [
      "HTML.svg",
      "CSS.svg",
      "java.svg",
      "Spring_Boot.svg",
      "MySQL_logo.svg",
      "docker.svg",
      "jenkins.svg",
    ],
    link: "#",
    github: "https://github.com/PodssilDev/Todo-Spring",
  },
  {
    title: "CS50 Finance Flask App",
    description:
      "A web-based application that allows users to manage a virtual stock portfolio. Users can register, log in, buy and sell stocks, view up-to-date stock prices, and track their transaction history. The application integrates with a third-party API to retrieve real-time market data and provides a clear and user-friendly interface for simulating and managing investments. Users can also see their buy / sell history.",
    image: "/projects/P2.gif",
    tags: ["python.svg", "New-flask.svg", "HTML.svg", "CSS.svg", "SQLite.svg"],
    link: "#",
    github: "https://github.com/PodssilDev/CS50-Finance",
  },
  {
    title: "Mallas - Subjects Planner for USACH",
    description:
      "A web application designed to help students plan and track their academic progress. It allows users to mark subjects they have already passed or still need to take, using a clear visual color system. The platform includes study plans for Computer Science Engineering programs, covering both 11- and 8-semester curricula, providing an organized and intuitive way to manage academic planning.",
    image: "/projects/P3.gif",
    tags: ["React.svg", "HTML.svg", "CSS.svg", "JS.svg", "vercel.svg"],
    link: "https://mallas-usach-informatica.vercel.app",
    github: "https://github.com/PodssilDev/Malla-Interactiva",
  },
  {
    title: "RecetarioLibre - Recipe Search Platform",
    description:
      "A web application that allows users to search for recipes based on ingredients and dietary restrictions they have on hand. Users can input a list of ingredients, and the application will return a list of recipes that can be made using those ingredients. The application integrates Typesense to fetch recipe data and provides a user-friendly interface for searching and viewing recipes.",
    image: "/projects/P4.gif",
    tags: [
      "React.svg",
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "typesense.png",
      "docker.svg",
      "linux.svg",
    ],
    link: "#",
    github: "https://github.com/PodssilDev/RecetarioLibre",
  },
  {
    title: "Atento CallBase",
    description:
      "A patient tracking platform developed for a real client, Atento Dent Clinic. The system centralizes patient information from multiple sources and allows staff to efficiently manage records through manual entry or Excel file uploads. It includes filtering, editing, and deletion features, as well as integrated communication via email and WhatsApp. The platform implements JWT-based authentication to ensure secure access to sensitive data.",
    image: "/projects/P5.gif",
    tags: [
      "React.svg",
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "java.svg",
      "Spring_Boot.svg",
      "MySQL_logo.svg",
      "docker.svg",
      "jenkins.svg",
      "sonarqube.svg",
      "ZAP.png",
    ],
    link: "#",
    github: "#",
  },
  {
    title: "Podssil Bits - Basic Portfolio",
    description:
      "A simple portfolio website built using React and Styled Components to showcase my projects and skills as a developer. The website features a clean and modern design, with sections for about me, projects, skills, and contact information. It was created as an early frontend learning project, focused on component structure and responsive layouts. The project is no longer actively maintained, except for dependency updates to mitigate known vulnerabilities.",
    image: "/projects/P6.gif",
    tags: ["React.svg", "HTML.svg", "CSS.svg", "JS.svg", "vercel.svg"],
    link: "#",
    github: "#",
  },
  {
    title: "CodeChallenger - Python Practice Platform",
    description:
      "A web platform designed to practice Python programming through timed challenges. It features three difficulty levels: Basic, Intermediate, and Advanced, each containing a quiz based on Python code snippets. Users must determine the program output or the value of specific variables, and upon completion, the final score and elapsed time are displayed. This project was used for teaching purposes to explain application development and deployment concepts.",
    image: "/projects/P7.gif",
    tags: [
      "React.svg",
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "java.svg",
      "Spring_Boot.svg",
      "python.svg",
      "MySQL_logo.svg",
      "docker.svg",
      "jenkins.svg",
      "sonarqube.svg",
    ],
    link: "#",
    github:
      "https://github.com/PodssilDev/ayudantias-tingeso-mingeso/tree/main/pep3",
  },
  {
    title: "Doña Tencha - Pizza Store Frontend",
    description:
      "A frontend web application for a pizzeria that displays a menu with different types of pizzas, ingredients, sauces, and beverages. The application includes a shopping cart where selected items and total cost are displayed, along with a checkout form. Users can also build a custom pizza by selecting preferred ingredients from a list. The interface focuses on usability and design to provide a smooth ordering experience. The project is currently deployed and publicly accessible on Vercel.",
    image: "/projects/P8.gif",
    tags: [
      "React.svg",
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "docker.svg",
      "jenkins.svg",
      "sonarqube.svg",
      "vercel.svg",
    ],
    link: "https://dona-tencha-pizzeria.vercel.app",
    github: "https://github.com/PodssilDev/DonaTencha_Pizzeria",
  },
  {
    title: "MueblesStgo - Microservices WebApp",
    description:
      "A microservices-based employee tracking platform with the same core functionality as the monolithic version. It integrates Keycloak for authentication and access control, ensuring that only authorized users can upload .txt files, submit justifications and authorizations, and access salary information. The system also includes user-facing alerts implemented with SweetAlert to provide clear feedback during key actions and operations. Prometheus is used to collect service metrics and monitor system health. Grafana dashboards provide real-time visualization and observability across the platform.",
    image: "/projects/P9.gif",
    tags: [
      "React.svg",
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "java.svg",
      "Spring_Boot.svg",
      "MySQL_logo.svg",
      "docker.svg",
      "jenkins.svg",
      "Keycloak.png",
      "Grafana.svg",
      "Prometheus.svg",
    ],
    link: "#",
    github: "https://github.com/PodssilDev/MueblesStgo_Microservicios",
  },
  {
    title: "MueblesStgo - Monolithic WebApp",
    description:
      "An employee tracking platform designed to support Human Resources operations. The system allows HR staff to upload a .txt file containing employee entry and exit times, and to view a table with all registered employees, including name, birthdate, hire date, and category (A, B, or C). The platform also supports the submission of justifications and authorizations, which directly impact employee salaries. Additionally, it provides a detailed salary table showing total compensation, discounts, and bonuses. Terraform was used to provision and manage cloud infrastructure in a consistent and reproducible way.",
    image: "/projects/P10.gif",
    tags: [
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "java.svg",
      "Spring_Boot.svg",
      "MySQL_logo.svg",
      "docker.svg",
      "jenkins.svg",
      "sonarqube.svg",
      "digitalocean.svg",
    ],
    link: "#",
    github: "https://github.com/PodssilDev/MueblesStgo_Monolitico",
  },
  {
    title: "Never Be Alone",
    description:
      "An anonymous reporting application developed for USACH. The platform allows users to authenticate using their university email and supports role-based access for users and administrators. Administrators can view all submitted reports, including their recipients, details, and current status, as well as update report states. Regular users can submit new reports through a dedicated form and also view reports filed against them. The system is designed to preserve user anonymity while ensuring proper access control and traceability of reports, ensuring no retaliation.",
    image: "/projects/P11.gif",
    tags: [
      "Vue.svg",
      "HTML.svg",
      "CSS.svg",
      "JS.svg",
      "java.svg",
      "Spring_Boot.svg",
      "MySQL_logo.svg",
    ],
    link: "#",
    github: "https://github.com/nic0q/Never-Be-Alone",
  },
  {
    title: "Mist - Video Game Store",
    description:
      "A web application for a video game store that allows users to browse the catalog, view game details, and make purchases. The application features a user-friendly interface with high-quality images and descriptions of each game, as well as options for filtering and sorting the catalog by genre, platform, and price. Users can create accounts, add games to their cart, and complete the fictional checkout process. The application also tracks purchase activity to generate a ranking of the most frequently bought games, providing users with insight into popular titles.",
    image: "/projects/P12.gif",
    tags: ["HTML.svg", "CSS.svg", "PHP.svg", "Laravel.svg", "PostgreSQL.svg"],
    link: "#",
    github: "https://github.com/nic0q/Mist",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  )}

                  {project.github !== "#" && (
                    <a
                      href={project.github}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <img
                      key={tagIdx}
                      src={tag}
                      alt={tag}
                      className="h-6 object-contain"
                    />
                    /*<span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                   </span> */
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
