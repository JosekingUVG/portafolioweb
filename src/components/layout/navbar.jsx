"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../../styles/layout/navbar.module.css";

const navItems = [
  { href: "/home", label: "Inicio" },
  { href: "/about", label: "Acerca" },
  { href: "/projects", label: "Proyectos" },
  { href: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar}>
      <ul className={styles.tabs}>
        {navItems.map((item) => (
          <li key={item.href} className={pathname === item.href ? styles.active : ""}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}