export default function Toast({ message, type }) {
  return <div className={`toast ${type}`} role="status">{message}</div>
}
