import Navbar from "../layout/navbar";
import Footer from "../layout/footer";
import ContactForm from "./ContactForm";
import ContactStamp from "./ContactStamp";

export default function ContactPage() {
  return (
    <main className="contactPage">
      <div className="folderShell">
        <Navbar />

        <div className="contactContainer">
          <div className="formWrapper">
            <h1 className="formTitle">FORMULARIO DE CONTACTO</h1>
            <ContactForm />
          </div>

          <div className="contactSidebar">
            <ContactStamp status="OPEN FOR WORK" />

            <div className="socialLinks">
              <p className="socialLabel">Conéctate:</p>
              <a href="https://github.com" className="socialSticker">
                GitHub
              </a>
              <a href="https://linkedin.com" className="socialSticker">
                LinkedIn
              </a>
              <a href="mailto:jose@example.com" className="socialSticker">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
