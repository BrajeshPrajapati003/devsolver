import "./ProfileStats.css";

const ProfileStats = () => {

    const stats = [

        {
            title:"Blogs",
            value:15,
        },

        {
            title:"Likes",
            value:247,
        },

        {
            title:"Bookmarks",
            value:18,
        },

    ];

    return (

        <section className="profile-stats">

            {stats.map(stat=>(

                <div
                    key={stat.title}
                    className="profile-stat"
                >

                    <h2>{stat.value}</h2>

                    <p>{stat.title}</p>

                </div>

            ))}

        </section>

    );

};

export default ProfileStats;