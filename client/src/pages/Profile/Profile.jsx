import {
  useEffect,
  useState,
} from "react";

import { getProfile } from "../../api/authApi";

function Profile() {

  const [profile, setProfile] =
    useState(null);

  useEffect(() => {

    async function fetchProfile() {

      try {

        const data =
          await getProfile();

        setProfile(data.user);

      } catch (error) {

        console.log(error);

      }

    }

    fetchProfile();

  }, []);

  return (

    <div className="profile-page">

      <div className="profile-card">

        <h1>User Profile</h1>

        <div className="profile-info">

          <p>
            <strong>Full Name:</strong>
            {profile?.fullName}
          </p>

          <p>
            <strong>Email:</strong>
            {profile?.email}
          </p>

        </div>

      </div>

    </div>

  );
}

export default Profile;