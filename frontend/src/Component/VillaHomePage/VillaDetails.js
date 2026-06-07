// ✅ VillaDetails.jsx — Full-width immersive layout
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaMapMarkerAlt, FaMoneyBillWave } from "react-icons/fa";
import VillaBookingCalendar from "../BookingCalendar/VillaBookingCalendar"; 

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const VillaDetails = () => {
  const { name } = useParams();
  const [villa, setVilla] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVilla = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/villas/by-name/${decodeURIComponent(name)}`
        );
        setVilla(res.data);
      } catch (err) {
        console.error("Villa Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVilla();
  }, [name]);

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (!villa) return <p className="text-center py-20">Villa not found</p>;

  return (
    <div className="w-full bg-[#f5f0e6] min-h-screen">
              {/* Navbar */}
              <nav className="fixed top-0 w-full z-50 bg-[#0a2540]/80 backdrop-blur-sm border-b border-white/10">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                  <div className="text-[#e3b341] text-2xl font-bold tracking-wide">
                    Na Sewana
                  </div>
                  <ul className="flex gap-6 text-white font-medium">
                  <li>
                    <Link to="/villa-home" className="hover:text-[#e3b341] cursor-pointer transition">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/villa-activities" className="hover:text-[#e3b341] cursor-pointer transition">
                      Villa Activity
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-[#e3b341] cursor-pointer transition">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/login" className="hover:text-[#e3b341] cursor-pointer transition">
                      LogOut
                    </Link>
                  </li>
                </ul>
      
                </div>
              </nav>

      {/* Full-width Image Slideshow */}
      <div className="w-full h-[90vh] mt-16"> {/* added mt-16 so navbar doesn’t overlap */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={10}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          className="w-full h-[500px]"
        >
          {villa.images && villa.images.length > 0 ? (
            villa.images.map((_, i) => (
              <SwiperSlide key={i}>
                <img
                  src={`http://localhost:5000/api/villas/${villa._id}/image/${i}`}
                  alt={`${villa.name}-${i}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              </SwiperSlide>
            ))
          ) : (
            <p className="p-6 text-gray-500 italic">No images available</p>
          )}
        </Swiper>
      </div>

      {/* Villa Details Section */}
      <div className="w-full bg-white py-16 px-6 md:px-20">
        <h2 className="text-5xl font-extrabold text-[#0a2540] mb-6">
          {villa.name}
        </h2>

        <p className="text-lg text-gray-700 mb-2 flex items-center gap-2">
          <FaMapMarkerAlt className="text-red-600 text-xl" />
          <span className="font-semibold">Location:</span> {villa.location}
        </p>

        <p className="text-lg text-gray-700 mb-4 flex items-center gap-2">
          <FaMoneyBillWave className="text-green-600 text-xl" />
          <span className="font-semibold">Price:</span> Rs. {villa.price}
        </p>

        <p className="text-gray-600 leading-relaxed text-lg">
          {villa.description}
        </p>

        {/* Booking Calendar */}
        <VillaBookingCalendar villaName={villa.name} />

        {/* Back Button */}
        {/* <div className="mt-10">
          <Link
            to="/villa-home"
            className="inline-block px-8 py-3 rounded-lg bg-blue-900 text-white font-semibold shadow-md hover:bg-blue-800 transition focus:ring-2 focus:ring-yellow-500 focus:outline-none"
          >
            ← Back to Home
          </Link>
        </div> */}
      </div>
    </div>
  );
};

export default VillaDetails;
