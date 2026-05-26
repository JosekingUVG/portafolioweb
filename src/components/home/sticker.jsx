export default function Sticker({ title, children }) {
  return (
    <article className="sticker">
      <span className="stickerTitle">{title}</span>
      {children}
    </article>
  );
}
