import Navbar from "../layout/navbar";
import Footer from "../layout/footer";
import ProjectGrid from "./ProjectGrid";
import ProjectCard from "./ProjectCard";

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Proyecto 2: Not Balatro",
      description: "Not-Balatro es un videojuego inspirado en Balatro, desarrollado como una versión simplificada enfocada en mecánicas de poker, puntuación estratégica y modificadores dinámicos mediante jokers.",
      technologies: ["React", "Vite", "JavaScript"],
      image: "/projects/NotBalatro.png",
      github: "https://github.com/JosekingUVG/webproyecto2",
      demo: "#",
    },
    {
      id: 2,
      title: "Proyecto 1: Mini Blog",
      description: "Esta aplicación es un Mini Blog SPA desarrollado con HTML, CSS y JavaScript puro. Consume la API de DummyJSON para obtener publicaciones reales y permite crear contenido nuevo de forma local. La página ofrece una experiencia dinámica con navegación entre secciones, renderizado de cards, estados de carga y gestión de publicaciones.",
      technologies: ["HTML", "CSS", "JavaScript", "API"],
      image: "/projects/proy1.png",
      github: "https://github.com/JosekingUVG/webproyecto1",
      demo: "https://josekinguvg.github.io/webproyecto1/HTML/index.html",
    },
    {
      id: 3,
      title: "Lab 5: Mini Blog Dummy Json",
      description: "Este laboratorio consiste en desarrollar una Mini Blog Web Application utilizando HTML, CSS y JavaScript puro, consumiendo la API pública DummyJSON – Posts. La aplicación permite a los usuarios visualizar publicaciones reales, crear nuevas publicaciones localmente y navegar entre diferentes secciones de la página. Se implementan estados de carga para mejorar la experiencia del usuario durante la obtención de datos.",
      technologies: ["HTML", "CSS", "JavaScript", "API"],
      image: "/projects/lab5.png",
      github: "https://github.com/JosekingUVG/lab5web",
      demo: "https://josekinguvg.github.io/lab5web/HTML/",
    },
    {
      id: 4,
      title: "Lab 4: DISCI-APP 🎮",
      description: "Un juego que te permite crear tus propias metas y tareas, y recompensarte por cumplirlas. Inspirado en el concepto de gamificación, este proyecto busca motivar a los usuarios a alcanzar sus objetivos diarios de una manera divertida y entretenida.",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: "/projects/lab4.png",
      github: "https://github.com/JosekingUVG/lab4IntroJavaScript",
      demo: "https://josekinguvg.github.io/lab4IntroJavaScript/src/HTML/Index.html",
    },
    {
      id: 5,
      title: "Lab 2: Web Styling & Story Experience",
      description: "Un juego de aventura basado en decisiones que el usuario debe tomar para obtener distintos finales. El proyecto se centra en el diseño web utilizando HTML y CSS, creando una experiencia visual atractiva y envolvente para los jugadores mientras navegan por la historia.",
      technologies: ["HTML", "CSS"],
      image: "/projects/lab2.png",
      github: "https://github.com/JosekingUVG/lab2Web",
      demo: "https://josekinguvg.github.io/lab2Web/parte2/pages/start/",
    },
  ];

  return (
    <main className="projectsPage">
      <div className="folderShell">
        <Navbar />

        <div className="projectsContainer">
          <h1 className="projectsTitle">EXPEDIENTES</h1>

          <ProjectGrid>
            {projects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </ProjectGrid>
        </div>
      </div>

      <Footer />
    </main>
  );
}
