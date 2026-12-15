
const benefits = [
  ["⚒", "Small Batch & Ethical", "Direct workshop support"],
  ["◉", "100% Sustainable", "Raw & circular elements"],
  ["⬡", "Free Climate-Neutral Ship", "On orders over $80"],
  ["♡", "Direct Fair Trade", "True maker compensation"]
];

function Benefits() {
  return (
    <section className="benefits-wrap">
      <div className="benefits">

        {benefits.map((item) => (
          <div className="benefit" key={item[1]}>
            <span className="benefit-icon">{item[0]}</span>

            <div>
              <strong>{item[1]}</strong>
              <p>{item[2]}</p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Benefits;