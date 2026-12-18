import React from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import AirbnbFixedBadge from './components/AirbnbFixedBadge.jsx';
import HomePage from './pages/HomePage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import RegionPage from './pages/RegionPage.jsx';
import LocalServicePage from './pages/LocalServicePage.jsx';
import ServicesIndexPage from './pages/ServicesIndexPage.jsx';
import RegionsIndexPage from './pages/RegionsIndexPage.jsx';
import CityPage from './pages/CityPage.jsx';
import CitiesIndexPage from './pages/CitiesIndexPage.jsx';
import AirbnbPage from './pages/AirbnbPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { WHATSAPP_NUMBER } from './data/catalog.js';
import { RouterProvider, useRouter } from './utils/navigation.jsx';

function PageView() {
  const { route } = useRouter();

  if (route.type === 'home') {
    return <HomePage />;
  }
  if (route.type === 'service') {
    return <ServicePage service={route.service} />;
  }
  if (route.type === 'city') {
    return <CityPage cityInfo={route.cityInfo} />;
  }
  if (route.type === 'cities-index') {
    return <CitiesIndexPage />;
  }
  if (route.type === 'region') {
    return <RegionPage region={route.region} />;
  }
  if (route.type === 'local-service') {
    return <LocalServicePage cityInfo={route.cityInfo} service={route.service} />;
  }
  if (route.type === 'services-index') {
    return <ServicesIndexPage />;
  }
  if (route.type === 'regions-index') {
    return <RegionsIndexPage />;
  }
  if (route.type === 'airbnb-hub') {
    return <AirbnbPage />;
  }
  return <NotFoundPage />;
}

export default function App({ initialPath = '/' }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <div className="relative flow-root min-h-screen bg-[#FAF9F5] text-[#0F172A] selection:bg-[#EFF6F1] selection:text-[#1F5E3B]">
        <Navbar />
        <AirbnbFixedBadge />

        <main>
          <PageView />
        </main>

        <Footer />

        {/* Floating WhatsApp CTA */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20de%20servi%C3%A7o%20residencial%20no%20RJ.`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-[#1F5E3B] text-white rounded-full shadow-lg hover:bg-[#17492E] hover:scale-105 transition-all duration-200 group"
          aria-label="Falar no WhatsApp com Atendimento"
        >
          <div className="absolute right-full mr-3 bg-white border border-stone-200 text-[#0F172A] text-xs font-bold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 md:group-hover:opacity-100 transition-opacity pointer-events-none">
            Falar com Atendimento RJ
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 sm:w-7 sm:h-7">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a5.813 5.813 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </svg>
        </a>
      </div>
    </RouterProvider>
  );
}
