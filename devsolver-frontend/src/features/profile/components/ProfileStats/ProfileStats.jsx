
import { useEffect, useState } from "react";
import "./ProfileStats.css";

import { getMyPosts } from "../../../../api/userApi";
import { getMyBookmarks } from "../../../../api/bookmarkApi";

const ProfileStats = () => {
    const [stats, setStats] = useState([
        { title: "Blogs", value: 0 },
        { title: "Likes", value: 0 },
        { title: "Bookmarks", value: 0 },
    ]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [postsResponse, bookmarksResponse] =
                    await Promise.all([
                        getMyPosts({ page: 0, size: 1000 }),
                        getMyBookmarks({ page: 0, size: 1000 }),
                    ]);

                const posts = postsResponse.data.content || [];
                const bookmarks = bookmarksResponse.data.content || [];

                const totalLikes = posts.reduce(
                    (total, post) => total + (post.upvotes || 0),
                    0
                );

                setStats([
                    { title: "Blogs", value: postsResponse.data.totalElements ?? posts.length },
                    { title: "Likes", value: totalLikes },
                    { title: "Bookmarks", value: bookmarksResponse.data.totalElements ?? bookmarks.length },
                ]);
            } catch (error) {
                console.error("Failed to fetch profile stats:", error);
            }
        };

        fetchStats();
    }, []);

    return (
        <section className="profile-stats">
            {stats.map((stat) => (
                <div key={stat.title} className="profile-stat">
                    <h2>{stat.value}</h2>
                    <p>{stat.title}</p>
                </div>
            ))}
        </section>
    );
};

export default ProfileStats;
