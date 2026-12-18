import React from 'react';
import { Link, useRouter } from '../utils/navigation.jsx';
import AirbnbIcon from './AirbnbIcon.jsx';

export default function AirbnbFixedBadge() {
  const { route } = useRouter();
  const isAirbnbPage = route.type === 'airbnb-hub';

  return (
    <div className="pointer-events-none absolute top-[76px] lg:top-[80px] left-0 right-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/airbnb"
          aria-current={isAirbnbPage ? 'page' : undefined}
          className={`pointer-events-auto inline-flex items-center gap-3 sm:gap-3.5 pl-4 pr-6 py-1.5 sm:pl-5 sm:pr-7 sm:py-2 rounded-full bg-white text-[#0F172A] border border-white/95 shadow-[0_10px_32px_rgba(0,0,0,0.22)] hover:shadow-[0_14px_36px_rgba(255,56,92,0.28)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 max-w-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF385C] focus-visible:ring-offset-2 ${
            isAirbnbPage ? 'ring-2 ring-[#FF385C]/50' : ''
          }`}
        >
          <AirbnbIcon className="w-[42px] h-[42px] sm:w-[54px] sm:h-[54px] text-[#FF385C] shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-base sm:text-[19px] font-extrabold tracking-tight leading-none whitespace-nowrap">
            Serviços para Airbnb
          </span>
        </Link>
      </div>
    </div>
  );
}
