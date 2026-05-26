import Image from "next/image";

export default function HeroCard() {
  return (
    <div className="profileCard">
      <div className="photoFrame">
        <Image
          src="/images/profile.jpg"
          alt="Foto de perfil"
          fill
          sizes="(max-width: 480px) 100vw, 320px"
          className="profilePhoto"
        />
      </div>

      <div className="profileText">
        <span className="badge">Expediente técnico</span>
        <h1>Jose Rivera</h1>
        <p>Desarrollador web & estudiante técnico</p>
      </div>
    </div>
  );
}
