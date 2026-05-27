export default function ContactStamp({ status }) {
  return <div className={`contactStamp contactStamp--${status.replace(/\s+/g, "").toLowerCase()}`}>{status}</div>;
}
