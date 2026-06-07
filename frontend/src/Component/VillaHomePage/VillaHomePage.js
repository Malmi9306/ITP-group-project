import React from "react";
import bgImage from "../../assets/homevilla.jpg";
import villa1_1 from "../../assets/villa1_1.jpg";
import villa1_2 from "../../assets/villa1_2.jpg";
import villa1_3 from "../../assets/villa1_3.jpg";
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';


const VillaHomePage = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div
        className="relative min-h-screen w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-[#0a2540]/60"></div>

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

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-screen text-center px-4">
  <div className="bg-white/70 backdrop-blur-lg p-10 rounded-xl shadow-2xl max-w-2xl text-[#0a2540]">
    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
      Experience Luxury Living <br /> in the Heart of Nature
    </h1>
    <p className="mt-4 text-lg text-[#333]">
      Wake up to golden fields, fresh air, and the serenity of farm life.
      Your perfect countryside getaway awaits.
    </p>
    <button className="mt-6 px-10 py-3 rounded-full bg-[#e3b341] hover:bg-[#d4a624] text-[#0a2540] font-semibold shadow-lg transition">
      Book
    </button>
    <div className="mt-6 text-sm text-[#444] tracking-widest">
      ⭐⭐⭐⭐⭐ <br />
      RATED 5 STARS BY GUESTS
    </div>
  </div>
</div>

      </div>

      {/* About Section */}
      <section className="py-20 bg-[#f5f0e6] text-center">
        <h2 className="text-3xl font-bold text-[#0a2540]">About Us</h2>
        <p className="mt-4 max-w-2xl mx-auto text-[#0a2540]/80">
          At Sri Lankan Villas, we bring you closer to nature with luxury. 
          Enjoy the perfect countryside getaway with scenic views, 
          traditional hospitality, and modern comfort.
        </p>
      </section>

      {/* Featured Villas */}
      <section className="py-20 bg-[#f5f0e6]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-[#0a2540]">Our Villas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">

            {[{
              img: villa1_1,
              title: "Family Bungalow",
              desc: "6 Guests / 500 sq ft"
            }, {
              img: villa1_2,
              title: "Premium Chalet",
              desc: "3 Guests / 475 sq ft"
            }, {
              img: villa1_3,
              title: "Deluxe Chalet",
              desc: "2 Guests / 450 sq ft"
            }].map((villa, i) => (
              <div key={i} className="relative h-80 rounded-2xl overflow-hidden shadow-xl group">
                <img src={villa.img} alt={villa.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-[#0a2540]/0 group-hover:bg-[#0a2540]/70 transition-colors duration-500"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                  <h3 className="text-3xl md:text-4xl font-semibold text-[#f5f0e6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                    {villa.title}
                  </h3>
                  <p className="mt-2 text-[#f5f0e6]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {villa.desc}
                  </p>
                  <Link to={`/villa/${encodeURIComponent(villa.title)}`}>
                  <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <button className="px-4 py-2 rounded-full text-sm bg-[#e3b341] text-[#0a2540] font-semibold shadow-md hover:shadow-lg hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#e3b341]/40">
                      View Room
                    </button>
                  </div>
                  </Link>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      <section className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold text-[#0a2540] mb-6">Location</h2>
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-xl overflow-hidden shadow-xl border border-gray-200">
            <iframe
              title="Villa Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.4989838951915!2d80.99862797447948!3d6.329330525390363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae6a70054ee929f%3A0xca36fd5b51f7c62!2sNa%20Sewana%20Eco%20Friendly%20Project%20of%20Gangaramaya%20Sooriyawewa!5e0!3m2!1sen!2slk!4v1758202378278!5m2!1sen!2slk"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer className="w-full bg-[#0a2540] text-white py-16 px-6">
        {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-12 text-center md:text-left items-center md:items-start">

          
          {/* Na Sewana Description */}
          <div className="flex-1 max-w-sm">
            <h2 className="text-2xl font-bold text-[#facc15] mb-4">Na Sewana</h2>
            <p className="text-white/85 leading-relaxed">
              Na Sewana is a peaceful and luxurious villa nestled in the heart of nature,
              offering the perfect blend of comfort, privacy, and elegance for your getaway.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex-1 max-w-sm">
            <h3 className="text-2xl font-bold text-[#facc15] mb-6">Quick Links</h3>
            <ul className="space-y-2 text-white/85 text-base font-medium">
              <li>
                <Link to="/" className="hover:text-[#facc15] transition duration-200">
                  Donation
                </Link>
              </li>
              <li>
                <Link to="/villas" className="hover:text-[#facc15] transition duration-200">
                  Eco Tourism Reservation
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-[#facc15] transition duration-200">
                  Live TV
                </Link>
              </li>
            
              {/* ✅ Feedback Button Link */}
              <li>
                <Link
                  to="/villa-feedbackpage"
                  className="inline-block mt-4 px-5 py-2 bg-[#facc15] text-[#0a2540] font-semibold rounded-lg shadow hover:bg-[#e3b341] transition duration-200"
                >
                  Give Feedback
                </Link>
              </li>
            </ul>
          </div>


          {/* Contact Info */}
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-[#facc15] mb-4">Contact Us</h3>
            <ul className="space-y-2 text-white/85 text-center">
              <li className="flex justify-center md:justify-start items-center gap-2">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[#facc15]" />
                Sooriyawewa, Hambantota, Sri Lanka
              </li>
              <li className="flex justify-center md:justify-start items-center gap-2">
                <FontAwesomeIcon icon={faEnvelope} className="text-[#facc15]" />
                info@nasewana.com
              </li>
              <li className="flex justify-center md:justify-start items-center gap-2">
                <FontAwesomeIcon icon={faPhone} className="text-[#facc15]" />
                +94 77 123 4567
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-white/60">
          <p>© {new Date().getFullYear()} Na Sewana. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4 text-xl">
            <Link to="/facebook" className="hover:text-[#facc15] transition"><i className="fab fa-facebook-f"></i></Link>
            <Link to="/instagram" className="hover:text-[#facc15] transition"><i className="fab fa-instagram"></i></Link>
            <Link to="/twitter" className="hover:text-[#facc15] transition"><i className="fab fa-twitter"></i></Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VillaHomePage;
