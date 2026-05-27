import Navbar from "../layout/navbar";
import Footer from "../layout/footer";
import PaperSheet from "./PaperSheet";
import NoteSection from "./NoteSection";
import StickerLabel from "./StickerLabel";

export default function AboutPage() {
  return (
    <main className="aboutPage">
      <div className="folderShell">
        <Navbar />

        <div className="paperContainer">
          <PaperSheet>
            <div className="paperHeader">
              <h1>SOBRE MÍ</h1>
              <div className="headerLine"></div>
            </div>

            <div className="stickerLabels">
              <StickerLabel label="Frontend" color="blue" />
              <StickerLabel label="React" color="green" />
              <StickerLabel label="AI" color="yellow" />
              <StickerLabel label="Backend" color="pink" />
            </div>

            <div className="notesSections">
              <NoteSection icon="📌" title="¿Quién soy?">
                Soy estudiante técnico apasionado por el desarrollo web y la
                tecnología. Me encanta construir cosas que sean útiles y
                visualmente interesantes.
              </NoteSection>

              <NoteSection icon="💻" title="Especialidades">
                • Desarrollo Frontend con React
                • Next.js y aplicaciones web modernas
                • HTML5 y CSS3 puro
                • JavaScript moderno
              </NoteSection>

              <NoteSection icon="🚀" title="Aprendiendo">
                • TypeScript
                • Backend con Node.js
                • Bases de datos
                • Machine Learning
              </NoteSection>

              <NoteSection icon="⭐" title="Intereses">
                • Diseño de interfaces
                • Experiencia de usuario
                • Código limpio y mantenible
                • Proyectos de impacto social
              </NoteSection>
            </div>
          </PaperSheet>

          <div className="cornerClip"></div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
