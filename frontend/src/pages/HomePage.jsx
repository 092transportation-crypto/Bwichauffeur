import React from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import Hero from '../components/Hero';
import IntroContent from '../components/IntroContent';
import Services from '../components/Services';
import QuoteCTA from '../components/QuoteCTA';
import Fleet from '../components/Fleet';
import Gallery from '../components/Gallery';
import About from '../components/About';
import PromiseSection from '../components/Promise';
import BWIDifference from '../components/BWIDifference';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import Awards from '../components/Awards';
import HomeFAQ from '../components/HomeFAQ';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>BWI Chauffeur | Flat-Rate MD, DC & VA Car Service</title>
        <meta name="description" content="Flat-rate chauffeurs for BWI Airport transfers, corporate travel, weddings & hourly hire across MD, DC & VA — no surge, ever. 24/7. Call 877-609-1919." />
        <link rel="canonical" href="https://www.bwichauffeur.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.bwichauffeur.com/" />
        <meta property="og:title" content="BWI Chauffeur | Flat-Rate MD, DC & VA Car Service" />
        <meta property="og:description" content="Flat-rate chauffeurs for BWI Airport transfers, corporate travel, weddings & hourly hire across MD, DC & VA — no surge, ever. 24/7. Call 877-609-1919." />
        <meta property="og:image" content="https://www.bwichauffeur.com/logo.jpeg" />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="BWI Chauffeur | Flat-Rate MD, DC & VA Car Service" />
        <meta property="twitter:description" content="Flat-rate chauffeurs for BWI Airport transfers, corporate travel, weddings & hourly hire across MD, DC & VA — no surge, ever. 24/7. Call 877-609-1919." />
        <meta property="twitter:image" content="https://www.bwichauffeur.com/logo.jpeg" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            '@id': 'https://www.bwichauffeur.com',
            name: 'BWI Chauffeur',
            description:
              'Flat-rate, flight-tracked chauffeur service for BWI Marshall Airport, Baltimore, Annapolis, Columbia and the rest of Maryland, DC, Virginia and Delaware.',
            url: 'https://www.bwichauffeur.com/',
            telephone: '+1-877-609-1919',
            email: 'info@bwichauffeur.com',
            image: 'https://www.bwichauffeur.com/images/bmw-7series.webp',
            logo: 'https://www.bwichauffeur.com/logo.jpeg',
            openingHours: 'Mo-Su 00:00-23:59',
            geo: { '@type': 'GeoCoordinates', latitude: 39.1115, longitude: -76.8517 },
            sameAs: [
              'https://www.facebook.com/share/19oFQPdPwv/',
              'https://x.com/BwiChauffeur',
              'https://www.youtube.com/@bwichauffeur',
              'https://www.linkedin.com/in/bwi-chauffeur-5078a03a7',
            ],
            address: {
              '@type': 'PostalAddress',
              streetAddress: '9836 Lyon Ave',
              addressLocality: 'Laurel',
              addressRegion: 'MD',
              postalCode: '20723',
              addressCountry: 'US',
            },
            areaServed: [
              { '@type': 'State', name: 'Maryland' },
              { '@type': 'State', name: 'Virginia' },
              { '@type': 'State', name: 'Delaware' },
              { '@type': 'AdministrativeArea', name: 'Washington DC' },
            ],
            priceRange: '$$',
          })}
        </script>
      </Helmet>
      <Hero />
      <IntroContent />
      <Services />
      <QuoteCTA />
      <Fleet />
      <Gallery />
      <About />
      <PromiseSection />
      <BWIDifference />
      <Awards />
      <Testimonials />
      <WhyChooseUs />
      <HomeFAQ />
    </>
  );
};

export default HomePage;