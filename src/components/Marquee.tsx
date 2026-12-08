const items = ["Data Science", "Python", "Machine Learning", "SQL", "Analytics", "BCA 5th Sem"];

export default function Marquee() {
  const allItems = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}