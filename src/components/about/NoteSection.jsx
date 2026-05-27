export default function NoteSection({ icon, title, children }) {
  return (
    <div className="noteSection">
      <h3>
        <span className="icon">{icon}</span> {title}
      </h3>
      <p>{children}</p>
    </div>
  );
}
