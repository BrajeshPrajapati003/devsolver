import "./StatsSection.css";

const stats = [
  {
    number: "500+",
    label: "Blogs",
  },
  {
    number: "1K+",
    label: "Developers",
  },
  {
    number: "250+",
    label: "Solutions",
  },
];

const StatsSection = () => {
  return (
    <div className="stats-section">

      {stats.map((stat) => (

        <div
          key={stat.label}
          className="stat-card"
        >

          <h2>{stat.number}</h2>

          <p>{stat.label}</p>

        </div>

      ))}

    </div>
  );
};

export default StatsSection;