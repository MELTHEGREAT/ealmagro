export default function Chips({ items }) {
  return <ul className="chips">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}
