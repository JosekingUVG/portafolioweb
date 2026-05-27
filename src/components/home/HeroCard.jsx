import Image from "next/image";

export default function HeroCard() {
  return (
    <div className="profileCard">
      <div className="photoFrame">
        <Image
          src="/images/profile.jpeg"
          alt="Foto de perfil"
          fill
          sizes="(max-width: 480px) 100vw, 320px"
          className="profilePhoto"
        />
      </div>

      <div className="profileText">
        <span className="badge">Portafolio Web de proyectos e información personal</span>
        <h1>José Rivera</h1>
        <p>Desarrollador web & estudiante UVG</p>
      </div>
    </div>
  );
}
