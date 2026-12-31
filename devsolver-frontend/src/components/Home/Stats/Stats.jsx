
import { useEffect, useState } from "react";
import "./Stats.css";
import { getStats } from "../../../api/statsApi";

const Stats = () => {
  const [stats, setStats] = useState([
    { number: 0, label: "Problems Posted" },
    { number: 0, label: "Community Comments" },
    { number: 0, label: "Registered Developers" },
    { number: 0, label: "Technologies" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getStats();
        const data = response.data;

        setStats([
          { number: data.posts, label: "Problems Posted" },
          { number: data.comments, label: "Community Comments" },
          { number: data.users, label: "Registered Developers" },
          { number: data.tags, label: "Technologies" },
        ]);
      } catch (error) {
        console.error("Failed to fetch statistics:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="stats">
      <div className="container">
        <div className="section-title">
          <h2>Growing Every Day</h2>
          <p>
            Join developers collaborating, learning, and solving
            programming challenges together.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
