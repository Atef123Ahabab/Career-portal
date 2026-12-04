import React, { useState } from "react";
import PaymentModal from "./PaymentModal";
import axios from "axios";

const SubscriptionPage = ({ userEmail }) => {
  const [message, setMessage] = useState("");

  const handleUpgrade = async (planId) => {
    try {
      await axios.put(`http://localhost:1008/api/subscriptions/${planId}`, { email: userEmail });
      setMessage(`✅ Successfully upgraded to ${planId} plan!`);
    } catch (err) {
      setMessage("❌ Error upgrading plan.");
    }
  };

  return (
    <div style={{ background: "white", padding: "30px", borderRadius: "8px" }}>
      <h2>Subscription Plans</h2>
      {message && <p style={{ padding: "10px", background: "#e9f5ec", color: "green" }}>{message}</p>}
      
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        {["Free", "Premium", "Enterprise"].map(plan => (
          <div key={plan} style={{ flex: 1, border: "1px solid #ddd", padding: "20px", borderRadius: "8px", textAlign: "center" }}>
            <h3>{plan}</h3>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>${plan === "Free" ? "0" : plan === "Premium" ? "29.99" : "99.99"}</p>
            <button onClick={() => handleUpgrade(plan)} style={{ padding: "10px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", width: "100%", cursor: "pointer" }}>
              Select {plan}
            </button>
          </div>
        ))}
      </div>
      {selectedPlan && (
        <PaymentModal 
          plan={selectedPlan} 
          onClose={() => setSelectedPlan(null)} 
          onSuccess={handlePaymentSuccess} 
        />
      )}
    </div>
  );
};
export default SubscriptionPage;
