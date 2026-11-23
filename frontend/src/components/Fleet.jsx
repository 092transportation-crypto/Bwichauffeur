import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Star, Car, ArrowRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Fleet = () => {
  // The 7 fleet categories, in exact order — kept in sync with 92limo.com.
  // Each `slug` maps to a full spec sheet in src/data/fleetDetails.js, shown
  // at /fleet/:slug when a card is clicked.
  const vehicles = [
    {
      slug: 'business-sedan',
      category: 'Business Sedan',
      name: 'Mercedes-Benz E-Class 2023+ or similar',
      image: '/images/mercedes-e-class.webp',
      passengers: '3',
      luggage: '2',
      description:
        'Our everyday choice for a solo traveler or a pair heading to BWI from Columbia, Laurel or downtown Baltimore — quiet, polished and right for a client meeting. Mercedes E-Class or similar.',
      alt: 'Black Mercedes-Benz E-Class sedan, front three-quarter view'
    },
    {
      slug: 'first-class-sedan',
      category: 'First Class Sedan',
      name: 'BMW 7 Series / Mercedes S-Class 2023+ or similar',
      image: '/images/bmw-7-series.webp',
      passengers: '3',
      luggage: '2',
      description:
        'Our top sedan for executive BWI arrivals, Annapolis board dinners and VIP guests who want the most refined ride on the I-295 corridor. BMW 7 Series, Mercedes S-Class or similar.',
      alt: 'Black BMW 7 Series sedan parked outside a hotel entrance at dusk'
    },
    {
      slug: 'midsize-suv',
      category: 'Midsize SUV',
      name: 'Lincoln Nautilus 2023+ or similar',
      image: '/images/lincoln-nautilus.webp',
      passengers: '3',
      luggage: '4',
      description:
        'Extra cargo room without moving up to a full-size SUV — a good fit for a family flying out of BWI from Ellicott City or Glen Burnie with a few checked bags. Lincoln Nautilus or similar.',
      alt: 'Dark gray Lincoln Nautilus midsize SUV, front three-quarter view'
    },
    {
      slug: 'luxury-suv',
      category: 'Luxury SUV',
      name: 'GMC Yukon XL Denali 2023+ or similar',
      image: '/images/chevy-suburban.webp',
      passengers: '5',
      luggage: '5',
      description:
        'A full-size SUV with room for five riders and their luggage, popular for BWI pickups after long trips and for longer drives to DC, Northern Virginia or the Eastern Shore. GMC Yukon XL Denali or similar.',
      alt: 'Black GMC Yukon XL Denali parked beside a private jet on an airport ramp'
    },
    {
      slug: 'premium-suv',
      category: 'Premium SUV',
      name: 'Lincoln Navigator 2026+ or similar',
      image: '/images/cadillac-escalade.webp',
      passengers: '6',
      luggage: '5',
      description:
        'Our flagship SUV for six riders, booked for executive arrivals at BWI, wedding parties in Annapolis and anyone who wants a bigger cabin with first-class finish. Lincoln Navigator or similar.',
      alt: 'Black full-size luxury SUV parked on a brick plaza outside an office building'
    },
    {
      slug: 'sprinter-shuttle',
      category: 'Sprinter Shuttle',
      name: 'Mercedes Sprinter 2023+ or similar',
      image: '/images/sprinter-shuttle-seats.webp',
      passengers: '13',
      luggage: '13',
      description:
        'Keeps a whole group and its bags in one vehicle — team arrivals at BWI, conference shuttles to Baltimore hotels and family trips from Howard and Anne Arundel counties. Mercedes Sprinter or similar.',
      alt: 'Interior of a Mercedes Sprinter shuttle van showing rows of gray passenger seats'
    },
    {
      slug: 'sprinter-executive',
      category: 'Sprinter Executive',
      name: 'Mercedes Sprinter 2023+ or similar',
      image: '/images/mercedes-sprinter.webp',
      passengers: '13',
      luggage: '13',
      description:
        'A Sprinter with an upgraded executive cabin and mood lighting, booked for corporate groups, Baltimore and Annapolis weddings, proms and nights out where the ride is part of the event. Mercedes Sprinter or similar.',
      alt: 'Front view of a black Mercedes-Benz Sprinter executive van'
    }
  ];

  // If an image hasn't been uploaded yet, hide the broken <img> so the
  // gold placeholder behind it shows instead.
  const handleImgError = (e) => {
    e.currentTarget.style.display = 'none';
  };

  return (
    <section id="fleet" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our <span className="text-[#D4AF37]">Luxury Fleet</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Meticulously maintained premium vehicles for every occasion
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <Card
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border-[#D4AF37]/20 hover:border-[#D4AF37]/60 overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/20 flex flex-col"
              data-testid={`fleet-card-${index}`}
            >
              {/* Vehicle Image (gold placeholder behind, in case image not yet uploaded) */}
              <Link to={`/fleet/${vehicle.slug}`} data-testid={`fleet-details-link-${index}`} aria-label={`View details for the ${vehicle.category}`}>
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-800 via-gray-900 to-black">
                  {/* Placeholder layer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, #D4AF37 0, #D4AF37 2px, transparent 2px, transparent 18px)'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40">
                      <Car className="h-7 w-7 text-[#D4AF37]" />
                    </div>
                  </div>

                  {/* Actual image (sits on top of placeholder) */}
                  <img
                    src={vehicle.image}
                    alt={vehicle.alt}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                    onError={handleImgError}
                    className="absolute inset-0 w-full h-full object-cover z-10 group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay + category */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none z-20" />
                  <div className="absolute bottom-4 left-4 right-4 z-30">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">{vehicle.category}</h3>
                  </div>
                </div>
              </Link>

              <CardContent className="p-6 flex flex-col flex-1">
                {/* Category label — gold, at top */}
                <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2">
                  {vehicle.category}
                </span>

                {/* Vehicle name */}
                <Link to={`/fleet/${vehicle.slug}`} className="hover:text-[#D4AF37] transition-colors">
                  <h3 className="text-lg font-bold text-white mb-4">{vehicle.name}</h3>
                </Link>

                {/* Capacity: passengers + luggage with icons */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-800">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-[#D4AF37]" />
                    <span className="text-white font-medium">{vehicle.passengers} Passengers</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-5 w-5 text-[#D4AF37]" />
                    <span className="text-white font-medium">{vehicle.luggage} Bags</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 mb-6 text-sm flex-1">{vehicle.description}</p>

                {/* View Details + Book Now buttons */}
                <div className="flex flex-col gap-2.5">
                  <Link
                    to={`/fleet/${vehicle.slug}`}
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 border border-[#D4AF37]/50 text-[#D4AF37] font-bold rounded-lg hover:bg-[#D4AF37]/10 transition-all duration-300"
                    data-testid={`fleet-view-details-${index}`}
                    aria-label={`View details for the ${vehicle.category}`}
                  >
                    View Details &amp; Specs
                  </Link>
                  <Link
                    to="/booking"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-gradient-to-r from-[#D4AF37] to-[#F4E5C3] text-black font-bold rounded-lg hover:shadow-lg hover:shadow-[#D4AF37]/40 transition-all duration-300"
                    data-testid={`fleet-book-${index}`}
                    aria-label={`Book the ${vehicle.category}`}
                  >
                    Book the {vehicle.category}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Message */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#D4AF37]/10 to-[#F4E5C3]/10 border border-[#D4AF37]/30 rounded-full px-6 py-3">
            <Star className="h-5 w-5 text-[#D4AF37]" />
            <span className="text-gray-300">All vehicles are fully licensed, insured, and professionally maintained</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;
