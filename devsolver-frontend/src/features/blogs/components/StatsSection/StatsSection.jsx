
import { useEffect, useState } from "react";
import "./StatsSection.css";

import { getAllPosts } from "../../../../api/postApi";

const StatsSection = () => {
  const [totalBlogs, setTotalBlogs] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAllPosts({
          page: 0,
          size: 1,
        });

        setTotalBlogs(response.data.totalElements ?? 0);
      } catch (error) {
        console.error("Failed to fetch blog statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return null;
  }

  return (
    <div className="stats-section">
      <div className="stat-card">
        <h2>{totalBlogs}</h2>
        <p>Total Blogs</p>
      </div>
    </div>
  );
};

export default StatsSection;
