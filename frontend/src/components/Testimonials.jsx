import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

// Google search for the business's reviews. Replace with the exact Google
// Business Profile reviews link once the owner confirms it.
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=BWI+Chauffeur+reviews';

// Reviews section. It used to show sample reviews and rating stats that could
// not be traced to real customers; it now sends visitors to Google, where
// every review is posted from a signed-in account.
const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-6 w-6 text-[#D4AF37] fill-current" />
          ))}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          What Our <span className="text-[#D4AF37]">Clients Say</span>
        </h2>
        <p className="text-xl text-gray-400 mb-10">
          Our customer reviews are on Google, posted by riders after their trips. Read them there, or leave one after your own ride.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#F4E5C3] text-black font-bold rounded-lg hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all duration-300"
          >
            See Google Reviews
          </a>
          <Link
            to="/booking"
            className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#D4AF37] text-[#D4AF37] font-bold rounded-lg hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
          >
            Book Your Ride
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
