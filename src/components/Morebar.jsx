export default function Morebar({ onClick, label }) {
  return (
    <section className="morebar" aria-label="Load more">
      <button
        className="morebar__btn"
        type="button"
        onClick={onClick}
        style={{minWidth: "180px", letterSpacing: "0.4px"}}
      >
        {label}
      </button>
    </section>
  );
}
