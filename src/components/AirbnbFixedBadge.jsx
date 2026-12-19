import React from 'react';
import { Link, useRouter } from '../utils/navigation.jsx';

export default function AirbnbFixedBadge() {
  const { route } = useRouter();
  const isAirbnbPage = route.type === 'airbnb-hub';

  return (
    <div className="pointer-events-none absolute top-[76px] lg:top-[80px] left-0 right-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/airbnb"
          aria-current={isAirbnbPage ? 'page' : undefined}
          className={`pointer-events-auto inline-flex items-center gap-3 sm:gap-4 p-1.5 pr-5 sm:p-2 sm:pr-7 rounded-full bg-white text-[#0F172A] border-2 border-[#FF7A85] shadow-[0_10px_28px_rgba(0,0,0,0.16),0_0_0_1px_rgba(255,88,95,0.14)] hover:border-[#FF585F] hover:shadow-[0_14px_34px_rgba(255,88,95,0.28)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-200 max-w-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF585F] focus-visible:ring-offset-2 ${
            isAirbnbPage ? 'border-[#FF585F] ring-2 ring-[#FF585F]/25' : ''
          }`}
        >
          <span className="relative w-[44px] h-[44px] sm:w-[54px] sm:h-[54px] rounded-full overflow-hidden shrink-0 bg-[#FF585F] transition-transform duration-200 group-hover:scale-105">
            <img
              src="/assets/aistudio/image_d8210a73.png"
              alt=""
              aria-hidden="true"
              width={638}
              height={480}
              className="w-full h-full object-cover object-center scale-[1.11] select-none pointer-events-none"
            />
          </span>
          <span className="font-display text-base sm:text-[20px] font-extrabold text-[#0F172A] tracking-tight leading-none whitespace-nowrap">
            Serviços para Airbnb
          </span>
        </Link>
      </div>
    </div>
  );
}
