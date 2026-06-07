import React, { useEffect, useState } from "react";
import axios from "axios";
import VillaForm from "./VillaForm";
import VillaList from "./VillaList";
import { Link } from "react-router-dom";

const VillasPage = () => {
  const [villas, setVillas] = useState([]);
  const [editingVilla, setEditingVilla] = useState(null);

  useEffect(() => {
    const fetchVillas = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/villas");
        setVillas(res.data);
      } catch (err) {
        console.error("Fetch Error:", err.response?.data || err.message);
      }
    };
    fetchVillas();
  }, []);

  const handleVillaAdded = (newVilla) => setVillas([...villas, newVilla]);

  const handleVillaUpdated = (updatedVilla) =>
    setVillas(villas.map((v) => (v._id === updatedVilla._id ? updatedVilla : v)));

  return (
    <div className="min-h-screen bg-[#E6F0FA] p-6 md:p-10 font-sans">
      {/* Back Button */}
      <div className="mt-10">
        <Link
          to="/admin-page"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-blue-800 font-semibold shadow-lg hover:bg-blue-50 transition-all duration-300 border border-blue-200 hover:border-blue-300"
        >
          <span>←</span>
          Back<></>
        </Link>
      </div>
      <br></br>
      {/* Header Box */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 border border-blue-500 shadow-2xl rounded-2xl px-8 py-8 mb-10 text-center">
        {/* <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-white"></span>
        </div> */}
        <h1 className="text-4xl font-bold text-white mb-3">
          Villa Management
        </h1>
        <p className="text-blue-100 text-lg font-medium">
          Add new villas, manage descriptions, images, and prices with ease.
        </p>
      </div>

      {/* Villa Form */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-blue-200 rounded-2xl shadow-xl p-8 mb-12">
          <VillaForm
            onVillaAdded={handleVillaAdded}
            onVillaUpdated={handleVillaUpdated}
            editingVilla={editingVilla}
            setEditingVilla={setEditingVilla}
          />
        </div>
      </div>

      {/* Villa List */}
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-block bg-white rounded-xl px-6 py-4 border border-blue-200 shadow-lg">
            <h2 className="text-3xl font-bold text-blue-900 mb-2">
              All Villas
            </h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto"></div>
          </div>
        </div>
        
        <div className="bg-white border border-blue-200 rounded-2xl shadow-xl p-6">
          <VillaList
            villas={villas}
            setVillas={setVillas}
            setEditingVilla={setEditingVilla}
          />
        </div>
      </div>

      {/* Footer Stats */}
      <div className="max-w-4xl mx-auto mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-blue-200 rounded-xl p-6 text-center shadow-lg">
            <div className="text-2xl font-bold text-blue-900 mb-2">{villas.length}</div>
            <div className="text-blue-700 font-medium">Total Villas</div>
          </div>
          <div className="bg-white border border-blue-200 rounded-xl p-6 text-center shadow-lg">
            <div className="text-2xl font-bold text-blue-900 mb-2">
              {villas.filter(v => v.isAvailable !== false).length}
            </div>
            <div className="text-blue-700 font-medium">Available Villas</div>
          </div>
          <div className="bg-white border border-blue-200 rounded-xl p-6 text-center shadow-lg">
            <div className="text-2xl font-bold text-blue-900 mb-2">
              {villas.reduce((acc, villa) => acc + (villa.price || 0), 0).toLocaleString()}
            </div>
            <div className="text-blue-700 font-medium">Total Value</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VillasPage;