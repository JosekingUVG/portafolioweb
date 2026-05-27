export default function ProjectCard({
  title,
  description,
  technologies,
  image,
  github,
  demo,
}) {
  return (
    <div className="projectCard">
      <div className="projectImage">
        <img src={image} alt={title} />
        <div className="cardPin"></div>
      </div>

      <div className="projectInfo">
        <h3>{title}</h3>
        <p className="description">{description}</p>

        <div className="techTags">
          {technologies.map((tech) => (
            <span key={tech} className="techTag">
              {tech}
            </span>
          ))}
        </div>

        <div className="projectLinks">
          <a href={github} className="linkButton linkGithub">
            GitHub
          </a>
          <a href={demo} className="linkButton linkDemo">
            Demo
          </a>
        </div>
      </div>
    </div>
  );
}
