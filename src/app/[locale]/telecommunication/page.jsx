'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

// Images
import imgOne from '../../../../public/images/r1.png';
import imgTwo from '../../../../public/images/r2.png';
import imgThree from '../../../../public/images/r3.png';
import imgFour from '../../../../public/images/Containerc.png';
import imgFive from '../../../../public/images/Containerc (1).png';
import imgSix from '../../../../public/images/Containerc (2).png';
import imgSeven from '../../../../public/images/Containerc (3).png';

const Telecommunication = () => {
  const t = useTranslations('Telecommunication');
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.2 });

  // نسحب الـ array من json
  const services = t.raw('services');

  // array للصور اللي هتتحط في الـ cards
  const images = [imgFour, imgFive, imgSix, imgSeven];

  return (
    <div ref={ref} className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl">

      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col gap-6 md:flex-row md:gap-8"
      >
        {/* Left Column */}
        <div className="flex flex-col space-y-4 mt-8 md:mt-8" style={{ flexBasis: '40%' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-4xl text-secondary font-semibold mb-4 leading-hero">
              {t('heading')}
            </h2>
            <p className="text-textspan mb-4 text-sm leading-6">
              {t('description')}
            </p>
            <Link href="/contact">
              <button className="mb-4 rounded-lg px-6 py-4 gap-2 bg-secondary text-base">
                {t('button')}
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Image src={imgOne} alt="" className="w-full h-48 object-cover md:h-auto" />
          </motion.div>
        </div>

        {/* Middle Column */}
        <motion.div
          className="flex-1 flex items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Image src={imgTwo} alt="" className="w-full h-48 object-cover md:h-auto" />
        </motion.div>

        {/* Right Column */}
        <motion.div
          className="flex-1 flex flex-col items-end"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Image src={imgThree} alt="" className="w-full h-48 object-cover md:h-auto" />
          <p className="mt-4 mb-10 text-gray-700 mr-auto">{t('quote')}</p>
        </motion.div>
      </motion.div>

      {/* Services Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-8"
      >
        <p className="font-extrabold text-2xl leading-9">{t('servicesHeading')}</p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-6 mt-4 mb-4">
          {services.map((srv, i) => (
            <motion.div
              key={i}
              className="flex flex-col flex-1"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.2 }}
            >
              <div className="bg-dropdown p-6 rounded-t-lg h-full">
                <p className="mb-2">{srv.title}</p>
                <p className="text-textspan text-sm">{srv.description}</p>
              </div>
              <Image
                src={images[i]}
                alt=""
                className="w-full h-auto object-cover rounded-b-lg flex-grow"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Telecommunication;
