import "./Profile.css";

import MainLayout from "../../components/layout/MainLayout/MainLayout";

import ProfileHeader from "../../features/profile/components/ProfileHeader/ProfileHeader";
import ProfileStats from "../../features/profile/components/ProfileStats/ProfileStats";
import MyBlogs from "../../features/profile/components/MyBlogs/MyBlogs";
import AccountActions from "../../features/profile/components/AccountActions/AccountActions";

const Profile = () => {

  return (

    <MainLayout>

      <section className="profile-page">

        <div className="container">

          <ProfileHeader />

          <ProfileStats />

          <MyBlogs />

          <AccountActions />

        </div>

      </section>

    </MainLayout>

  );

};

export default Profile;