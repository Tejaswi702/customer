import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function Profile() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");

  // 🔹 Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        navigate("/");
        return;
      }

      const { data, error } = await supabase
        .from("profile")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) {
        alert(error.message);
      } else {
        setFullName(data.full_name || "");
        setPhone(data.phone || "");
        setAddress(data.address || "");
        setPincode(data.pincode || "");
      }

      setLoading(false);
    };

    fetchProfile();
  }, [navigate]);

  // 🔹 Update profile
  const handleUpdate = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error } = await supabase
      .from("profile")
      .update({
        full_name: fullName,
        phone: phone,
        address: address,
        pincode: pincode,
      })
      .eq("id", user.id);

    if (error) {
      alert(error.message);
    } else {
      alert("Profile updated successfully");
      setIsEditing(false); // 🔒 back to read-only
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">My Profile</h2>

        <input
          className="auth-input"
          value={fullName}
          disabled={!isEditing}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          className="auth-input"
          value={phone}
          disabled={!isEditing}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          className="auth-input"
          value={address}
          disabled={!isEditing}
          placeholder="Address"
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          className="auth-input"
          value={pincode}
          disabled={!isEditing}
          placeholder="Pincode"
          onChange={(e) => setPincode(e.target.value)}
        />

        {!isEditing ? (
          <button
            className="auth-button"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        ) : (
          <button className="auth-button" onClick={handleUpdate}>
            Update Profile
          </button>
        )}
      </div>
    </div>
  );
}

export default Profile;