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
              Construyo portafolios con estructura de carpeta física y formato de
              expediente profesional.
            </Sticker>

            <Sticker title="Tecnologías">
              <ul className="techList">
                <TechBadge label="React" />
                <TechBadge label="Next.js" />
                <TechBadge label="HTML & CSS" />
              </ul>
            </Sticker>

            <Sticker title="Links">
              <p>GitHub · LinkedIn · Contacto</p>
            </Sticker>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
