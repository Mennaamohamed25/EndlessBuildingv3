'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link'; 
import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/20/solid';
import { useTranslations, useLocale } from 'next-intl';

// Images
import headerOne from '../../public/images/headerone.png';
import headerTwo from '../../public/images/headerTwo.png';
import headerThree from '../../public/images/headerThree.png';
import TestmIconOne from '../../public/images/sevlogo.svg';
import TestmIconTwo from '../../public/images/sevlogo2.svg';
import TestmIconThree from '../../public/images/sevlogo3.svg';
import TestmIconFour from '../../public/images/sevlogo4.svg';

// Array of header images for the slider
const headerImages = [headerOne, headerTwo, headerThree];
// Array of partner logos for the scroller
const partnerLogos = [TestmIconOne, TestmIconTwo, TestmIconThree, TestmIconFour];

export default function Header() {
  // State to track the current slide
  const [currentSlide, setCurrentSlide] = useState(0);
  const t = useTranslations(); 
  const locale = useLocale(); 

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % headerImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Overlay gradient direction based on locale
  const overlayStyle = locale === 'ar' 
    ? 'bg-gradient-to-l from-black/60 to-transparent'  // gradient from right to left in Arabic
    : 'bg-gradient-to-r from-black/0 to-transparent';  // gradient from left to right in English

  return (
    <header className="relative w-[98%] mx-auto bg-cover bg-center xs:h-auto sm:h-auto md:h-screen lg:h-screen rounded-[16px] overflow-hidden">
      
      {/* Background images with fade transition */}
      {headerImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}
          style={{
            backgroundImage: `url(${image.src})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            height: '100%',
            width: '100%',
          }}
        />
      ))}

      {/* Overlay gradient */}
      <div className={`absolute inset-0 ${overlayStyle} rounded-[16px]`}></div>

      {/* Content container */}
      <div className="relative z-10 mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl h-full flex justify-start py-[5rem]">
        <div className={`flex flex-col justify-center items-start h-full text-start xs:w-full sm:px-2 sm:w-full md:w-[778px] ${locale === 'ar' ? 'text-right' : 'text-left'}`}>
          
          {/* Heading text */}
          <p className="text-white font-semibold mb-4 text-[30px] leading-[30px] sm:text-[24px] sm:leading-[28px] md:text-[46px] md:leading-[48px] lg:text-[64px] lg:leading-[72px]">
            {t('Hero.title')}
          </p>

          {/* Subheading text */}
          <p className="text-textspan text-lg mb-4 xs:text-sm">
            {t('Hero.subtitle')}
          </p>

          {/* Call to Action Button */}
          <Link href={`/${locale}/contact`}>
            <button className="bg-main text-white rounded-[8px] py-[12px] px-[16px] text-sm md:py-3 md:px-6 sm:py-2 sm:px-4 hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition duration-300">
              {t('Hero.ctaText')}
            </button>
          </Link>

          {/* Partners logos and rating section */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 mt-4">
            
            {/* Logos horizontal scroller */}
            <motion.div
              className="
                flex items-center gap-x-4
                overflow-x-auto overflow-y-hidden
                whitespace-nowrap
                no-scrollbar
                flex-shrink-0
              "
              dir="ltr"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              {partnerLogos.map((logo, index) => (
                <motion.img
                  key={index}
                  src={logo.src}
                  alt={`partner-${index}`}
                  className="h-16 sm:h-20 object-contain flex-shrink-0"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                />
              ))}
            </motion.div>

            {/* Text rating on the side */}
            <div className="flex flex-col text-white gap-1 ms-4">
              <p className="font-medium text-sm sm:text-base">
                {t('Hero.customerTrust')}
              </p>
              <div className="flex items-center text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
                <span className="text-white ms-2">4.6/5</span>
                <span className="text-gray-400 text-xs ms-1">
                  {t('Hero.reviewsCount')}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
        {headerImages.map((_, index) => (
          <div
            key={index}
            className={`w-7 h-1 rounded ${currentSlide === index ? 'bg-main' : 'bg-base'}`}
          />
        ))}
      </div>

    </header>
  );
}
