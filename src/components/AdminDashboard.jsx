import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Replace with your deployed Google Apps Script URL
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbybbQV9I8isyNYwi9NT1zQLm8Fts9sDAWGvEW7Prq1V4rUnC6XXJzLd2Kr-HMiTGW2t/exec";

function AdminDashboard() {
  const [reviewsCount, setReviewsCount] = useState(0);
  const [notificationsCount, setNotificationsCount] = useState(0);
  const [totalVisitors, setTotalVisitors] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    // Fetch Reviews count
    fetch(`${SCRIPT_URL}?type=reviews`)
      .then((res) => res.json())
      .then((data) => setReviewsCount(data.count || 0))
      .catch((err) => console.error("Error fetching reviews:", err));

    // Fetch Notifications count
    fetch(`${SCRIPT_URL}?type=notifications`)
      .then((res) => res.json())
      .then((data) => setNotificationsCount(data.count || 0))
      .catch((err) => console.error("Error fetching notifications:", err));

    // Log visitor AND get total visitors
    fetch(`${SCRIPT_URL}?type=logVisitor`) // <-- this will append a new row in Visitors sheet
      .then((res) => res.json())
      .then((data) => setTotalVisitors(data.count || 0))
      .catch((err) => console.error("Error logging/fetching visitors:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <p style={{display:"flex",justifyContent:"center", fontSize:"45px", fontWeight:"bold",color:"#037103"
      }}>Welcome to Admin Dashboard!</p>

      {/* Stats Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        <div
          style={{ ...cardStyle("#17a2b8"), cursor: "pointer" }}
          onClick={() => navigate("/notifications")}
        >
          <h4>Notifications</h4>
          <p>{notificationsCount}</p>
        </div>

        <div
          style={{ ...cardStyle("#dc3545"), cursor: "pointer" }}
          onClick={() => navigate("/view-reviews")}
        >
          <h4>Reviews</h4>
          <p>{reviewsCount}</p>
        </div>

        <div style={cardStyle("#28a745")}>
          <h4>Total Visitors</h4>
          <p>{totalVisitors}</p>
        </div>
      </div>
    </div>
  );
}

// Card style function
const cardStyle = (bgColor) => ({
  backgroundColor: bgColor,
  color: "#fff",
  padding: "20px",
  borderRadius: "10px",
  flex: "1 1 200px",
  textAlign: "center",
  boxShadow: "2px 2px 10px rgba(0,0,0,0.1)",
});

export default AdminDashboard;