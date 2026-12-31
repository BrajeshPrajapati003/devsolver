
import { useEffect, useState } from "react";
import "./Profile.css";

import MainLayout from "../../components/layout/MainLayout/MainLayout";

import ProfileHeader from "../../features/profile/components/ProfileHeader/ProfileHeader";
import ProfileStats from "../../features/profile/components/ProfileStats/ProfileStats";
import MyBlogs from "../../features/profile/components/MyBlogs/MyBlogs";
import AccountActions from "../../features/profile/components/AccountActions/AccountActions";
import SavedBlogs from "../../features/profile/components/SavedBlogs/SavedBlogs";

import { getCurrentUser } from "../../api/userApi";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getCurrentUser();
        setUser(response.data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load your profile. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <MainLayout>
      <section className="profile-page">
        <div className="container">

          {loading && <p>Loading profile...</p>}

          {error && <p className="profile-error">{error}</p>}

          {user && (
            <>
              <ProfileHeader user={user}
                onProfileUpdate={setUser}
              />

              <ProfileStats />

              <MyBlogs />

              <SavedBlogs />

              <AccountActions />
            </>
          )}

        </div>
      </section>
    </MainLayout>
  );
};

export default Profile;
