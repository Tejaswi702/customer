import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function Services() {
  const navigate = useNavigate();

  // 🔒 Protect route (if user is not logged in, go to login)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        navigate("/");
      }
    });
  }, [navigate]);

  // ⏻ Logout function
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/"); // redirect to login page
  };

  return (
    <div className="auth-page">
      <div
        className="auth-card"
        style={{
          position: "relative", // 🔑 needed for bottom-right positioning
        }}
      >
        {/* 👤 Profile icon (top-right) */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            fontSize: "22px",
            cursor: "pointer",
          }}
          title="My Profile"
          onClick={() => navigate("/profile")}
        >
          👤
        </div>

        <h2 className="auth-title">Our Services</h2>

        <ul style={{ textAlign: "left", marginTop: "10px" }}>
          <li>✔ Service One</li>
          <li>✔ Service Two</li>
          <li>✔ Service Three</li>
          <li>✔ Service Four</li>
        </ul>

        {/* ⏻ Logout emoji (BOTTOM-RIGHT) */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            right: "20px",
            fontSize: "24px",
            cursor: "pointer",
          }}
          title="Logout"
          onClick={handleLogout}
        >
          ⏻
        </div>
      </div>
    </div>
  );
}

export default Services;
