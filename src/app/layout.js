import "../styles/globals.css";
import "../styles/layout/navbar.css";
import "../styles/layout/footer.css";
import "../styles/home/home.css";
import "../styles/about/about.css";
import "../styles/projects/projects.css";
import "../styles/contact/contact.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}