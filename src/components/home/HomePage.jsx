import Navbar from "../layout/navbar";
import Footer from "../layout/footer";
import HeroCard from "./HeroCard";
import Sticker from "./sticker";
import TechBadge from "./badge";

export default function HomePage() {
  return (
    <main className="homePage">
      <div className="folderShell">
        <Navbar />

        <div className="folderPanel">
          <HeroCard />

          <div className="stickerGrid">
            <Sticker title="Sobre mí">
              Estudiante de Ingeniería en Sistemas de Información en la UVG, apasionado por el desarrollo web y la tecnología. Me encanta crear soluciones innovadoras y aprender nuevas tecnologías.
            </Sticker>

            <Sticker title="Tecnologías">
              <ul className="techList">
                <TechBadge label="React" />
                <TechBadge label="Next.js" />
                <TechBadge label="HTML & CSS" />
                <TechBadge label="Java & Kotlin" />
                <TechBadge label="SQL & PostgreSQL" />
                <TechBadge label="Git" />
              </ul>
            </Sticker>

            <Sticker title="Links">
              <p><a href="https://github.com/josekingUVG/">GitHub</a> · <a href="https://www.linkedin.com/in/jlriverab/">LinkedIn</a> · <a href="mailto:joseleonelriv@gmail.com">Contacto</a></p>
            </Sticker>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
