import React, { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const HomeFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How much does BWI airport car service cost?',
      answer:
        'Every BWI transfer is quoted as a flat rate based on your vehicle class and the distance to or from the airport. That rate covers fuel, tolls, flight tracking and your chauffeur, with no surge pricing and no overnight fees. Request a quote online or call 877-609-1919 for the exact price from your address.'
    },
    {
      question: 'How far in advance should I book?',
      answer:
        'Reserve your BWI ride no later than the evening before you travel. For early-morning flights out of BWI, holiday travel and busy event weekends in Baltimore, book further ahead because vehicles fill up. Same-day requests are welcome when a car is free, and our dispatch line answers 24/7 at 877-609-1919.'
    },
    {
      question: 'Do you track flights?',
      answer:
        'Yes. We follow your flight in real time from departure to touchdown at BWI, so your chauffeur arrives for the actual landing instead of the time printed on your ticket. An early arrival or a long delay is handled on our end without a phone call from you. Pickups also include 45 minutes of free waiting time for domestic flights and 60 minutes for international flights.'
    },
    {
      question: 'What vehicles do you offer?',
      answer:
        'Our sedans are late-model Mercedes-Benz E-Class and S-Class and BMW 7 Series cars. For more room we run Lincoln Navigator and Chevrolet Suburban SUVs, and Mercedes Sprinter vans carry larger groups. Each vehicle is detailed before your trip and driven by a professional, background-checked chauffeur.'
    },
    {
      question: 'Do you serve DCA and IAD airports too?',
      answer:
        'Yes. BWI Marshall is our home airport, but we also run flat-rate, flight-tracked transfers to and from Reagan National (DCA), Washington Dulles (IAD) and Philadelphia International (PHL). Pickups can start anywhere in Maryland, DC, Virginia or Delaware.'
    },
    {
      question: 'Do you offer corporate accounts for frequent business travel?',
      answer:
        'Yes. Standing corporate accounts get a single point of contact, consolidated monthly invoicing, and priority dispatch for recurring routes like a weekly executive commute or a standing conference shuttle. Call 877-609-1919 to set one up.'
    },
    {
      question: 'Can I book an hourly, as-directed chauffeur instead of a one-way trip?',
      answer:
        'Yes. Hourly, as-directed service keeps the same chauffeur and vehicle with you for a multi-stop day, such as a roadshow, a wedding timeline, campus tours or a night out with several stops. It is billed by the hour with a three- to four-hour minimum.'
    },
    {
      question: 'Do you serve Northern Virginia locations like Tysons Corner and Reston?',
      answer:
        'Yes. Along with Maryland, Washington DC and Delaware, we regularly drive to Northern Virginia business hubs such as Tysons Corner and Reston. Both sit close to Dulles and Reagan National, so they pair easily with an airport transfer.'
    },
    {
      question: 'Which Maryland cities do you serve most often?',
      answer:
        'Baltimore, Annapolis, Columbia, Bethesda, Rockville and Silver Spring are our busiest cities, and we also serve Laurel, Ellicott City and Glen Burnie, all a short drive from BWI. Our chauffeurs cover all 23 Maryland counties plus Baltimore City. See our service areas page for your specific town.'
    },
    {
      question: 'What is your cancellation policy?',
      answer:
        'You can cancel a sedan or SUV ride at no charge as long as you do it at least 3 hours before pickup. For Sprinter vans, limousines and special-event bookings, free cancellation runs until 12 hours before pickup. Call 877-609-1919 or reply to your confirmation to cancel.'
    }
  ];

  return (
    <section id="home-faq" className="py-24 bg-black" data-testid="home-faq-section">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          })}
        </script>
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-[#F4E5C3] rounded-full flex items-center justify-center mx-auto mb-5">
            <HelpCircle className="h-7 w-7 text-black" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-[#D4AF37]">Questions</span>
          </h2>
          <p className="text-lg text-gray-400">
            Quick answers to what our riders ask the most
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                data-testid={`home-faq-item-${index}`}
                className="bg-gradient-to-br from-gray-900/60 to-gray-800/40 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-[#D4AF37]/5 transition-colors"
                  data-testid={`home-faq-toggle-${index}`}
                >
                  <span className="text-white font-semibold text-base md:text-lg pr-4">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-[#D4AF37] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                <div className={isOpen ? 'px-6 pb-6 -mt-1' : 'hidden'}>
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/faq"
            className="inline-flex items-center px-6 py-3 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-semibold rounded-md transition-all"
            data-testid="home-faq-view-all"
          >
            View All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
