export default function StickerLabel({ label, color }) {
  return (
    <span className={`stickerLabel stickerLabel--${color}`}>
      {label}
    </span>
  );
}
