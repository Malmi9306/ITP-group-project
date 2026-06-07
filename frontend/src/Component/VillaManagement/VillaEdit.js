// ✅ VillaEdit.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import VillaForm from "./VillaForm";

const VillaEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [villa, setVilla] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/villas/${id}`)
      .then((res) => {
        setVilla(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch Error:", err.response?.data || err.message);
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = (updatedVilla) => {
    // After update, go back to villa list
    navigate("/admin/villas");
  };

  if (loading) return <p className="text-center mt-10 text-blue-900">Loading...</p>;
  if (!villa) return <p className="text-center mt-10 text-red-600">Villa not found</p>;

  return (
    <div className="py-10">
      <VillaForm
        editingVilla={villa}
        onVillaUpdated={handleUpdate}
        setEditingVilla={() => {}}
        onVillaAdded={() => {}}
      />
    </div>
  );
};

export default VillaEdit;
