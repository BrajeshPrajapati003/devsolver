import "./ProfileHeader.css";

import { Avatar } from "../../../../components/ui";

const ProfileHeader = () => {

    return (

        <section className="profile-header">

            <Avatar
                name="Ankit Kumar Singh"
                size="large"
            />

            <h1>Ankit Kumar Singh</h1>

            <span>@ankit</span>

            <p>
                Full Stack Developer
            </p>

            <p>
                ankit@gmail.com
            </p>

        </section>

    );

};

export default ProfileHeader;