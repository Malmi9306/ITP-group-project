import React from "react";
import { useNavigate } from "react-router-dom";
import ActivityForm from "./ActivityForm";

export default function NewActivityPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h1>New Activity</h1>
      <ActivityForm
        onActivityAdded={() => navigate("/admin/activitiesList")}
      />

    </div>
  );
}

