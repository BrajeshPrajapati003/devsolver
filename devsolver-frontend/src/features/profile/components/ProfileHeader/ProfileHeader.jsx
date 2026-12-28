
import { useState } from "react";
import "./ProfileHeader.css";

import { Avatar } from "../../../../components/ui";
import { updateProfile } from "../../../../api/userApi";

const ProfileHeader = ({ user, onProfileUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user.username || "");
  const [bio, setBio] = useState(user.bio || "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (username.trim().length < 3 || username.trim().length > 20) {
      setError("Username must be between 3 and 20 characters.");
      return;
    }

    if (bio.length > 200) {
      setError("Bio cannot exceed 200 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await updateProfile({
        username: username.trim(),
        bio: bio.trim(),
      });

      onProfileUpdate(response.data);
      setIsEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (err) {
      console.error("Profile update failed:", err);

      setError(
        err.response?.data?.message || "Unable to update profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setUsername(user.username || "");
    setBio(user.bio || "");
    setError("");
    setIsEditing(false);
  };

  return (
    <section className="profile-header">
      <Avatar name={user.username} size="large" />

      {!isEditing ? (
        <>
          <h1>{user.username}</h1>
          <span>@{user.username}</span>
          <p>{user.bio || "No bio added yet."}</p>
          <p>{user.email}</p>

          <button
            className="profile-edit-button"
            onClick={() => {
              setSuccess("");
              setIsEditing(true);
            }}
          >
            Edit Profile
          </button>
        </>
      ) : (
        <form className="profile-edit-form" onSubmit={handleSave}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            minLength={3}
            maxLength={20}
            required
          />

          <label>Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            maxLength={200}
            rows={3}
          />

          <p className="bio-counter">{bio.length}/200 characters</p>

          {error && <p className="profile-message error">{error}</p>}

          <div className="profile-edit-actions">
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>

            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {success && <p className="profile-message success">{success}</p>}
    </section>
  );
};

export default ProfileHeader;
