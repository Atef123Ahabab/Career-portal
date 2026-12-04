import React, { useState } from "react";
import axios from "axios";
import PaymentModal from "./PaymentModal";

const recruiterPlans = [
  { 
    id: "free", 
    name: "Free", 
    price: "$0", 
    features: ["Basic Profile", "Apply to 5 jobs/mo"] 
  },
  { 
    id: "premium", 
    name: "Premium", 
    price: "$29.99", 
    features: ["Premium Profile", "Unlimited Applications", "See who viewed your profile"] 
  },
  { 
    id: "enterprise", 
    name: "Enterprise", 
    price: "$99.99", 
    features: ["Everything in Premium", "Featured Job Postings", "Dedicated Support"] 
  }
];

const seekerPlans = [
  { 
    id: "free", 
    name: "Free", 
    price: "$0", 
    features: ["Basic Profile", "Apply to 5 jobs/mo"] 
  },
  { 
    id: "pro", 
    name: "Pro Seeker", 
    price: "$19.99", 
    features: ["Highlighted Profile", "Unlimited Applications", "Direct Message Recruiters", "See Salary Insights"] 
  },
  { 
    id: "student", 
    name: "Student Pack", 
    price: "$4.99", 
    features: ["Valid Student ID Required", "Resume Review by AI", "Internship Board Access", "Career Coaching Webinars"] 
  }
];

const SubscriptionPage = ({ userEmail, role }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Determine which plans to show based on the user's role
  const plans = role === "recruiter" ? recruiterPlans : seekerPlans;

  const handlePaymentSuccess = async (planName, price) => {
    setSelectedPlan(null);
    setSuccessMsg(`Successfully subscribed to ${planName} (${price})!`);
    setErrorMsg("");
    
    // Sync with backend
    try {
      const planId = plans.find(p => p.name === planName)?.id || "free";
      await axios.put(`http://localhost:1008/api/subscriptions/${planId}`, { email: userEmail });
    } catch (e) { 
      console.error("Backend sync failed:", e); 
    }
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{ color: "#0a66c2", marginBottom: "20px" }}>
        {role === "recruiter" ? "Recruiter Subscription Plans" : "Job Seeker Subscription Plans"}
      </h2>
      
      {successMsg && <div style={{ background: "#d1e7dd", color: "#0f5132", padding: "15px", borderRadius: "8px", marginBottom: "20px", fontWeight: "bold" }}>{successMsg}</div>}
      {errorMsg && <div style={{ background: "#f8d7da", color: "#842029", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>{errorMsg}</div>}

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {plans.map((plan) => (
          <div key={plan.id} style={{ flex: 1, minWidth: "250px", background: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", border: "1px solid #e0e0e0", textAlign: "center", display: "flex", flexDirection: "column" }}>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>{plan.name}</h3>
            <div style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>{plan.price}</div>
            <ul style={{ listStyle: "none", padding: 0, marginBottom: "30px", color: "#555", fontSize: "14px", lineHeight: "1.8", textAlign: "left", flex: 1 }}>
              {plan.features.map((f, i) => <li key={i}>✓ {f}</li>)}
            </ul>
            <button 
              className="btn-primary" 
              onClick={() => setSelectedPlan(plan)}
              style={{ width: "100%", marginTop: "auto" }}
            >
              Select {plan.name}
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
