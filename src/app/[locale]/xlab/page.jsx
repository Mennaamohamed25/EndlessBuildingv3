'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

// Images
import imgOne from '../../../../public/images/xlabThree.png';
import imgTwo from '../../../../public/images/xlabTwo.png';
import imgThree from '../../../../public/images/xlabOne.png';
import imgFour from '../../../../public/images/xlabFour.png';
import imgFive from '../../../../public/images/xlabFive.png';
import imgSix from '../../../../public/images/xlabSix.png';
import imgSeven from '../../../../public/images/xlabSeven.png';
import imgEight from '../../../../public/images/xlabEight.png';
import imgNine from '../../../../public/images/xlabNine.png';

const serviceImages = [imgFour, imgFive, imgSix, imgSeven, imgEight, imgNine];
const servicePages = [
  'ai',
  'cybersecurity',
  'web',
  'industrial',
  'emerging',
  'specialized'
];

const XLab = () => {
  const t = useTranslations('XLab');
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.2 });
  const pathname = usePathname();
  const locale = pathname?.split('/')[1]; // Get current locale from URL

  return (
    <div ref={ref} className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl">

      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col gap-6 md:flex-row md:gap-8 mt-8"
      >
        {/* Left Column */}
        <div className="flex flex-col space-y-4" style={{ flexBasis: '40%' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-4xl text-secondary font-semibold mb-4 leading-hero">{t('heading')}</h2>
            <p className="text-textspan mb-4" style={{ fontSize: '14px', lineHeight: '1.5rem' }}>
              {t('description')}
            </p>
            <Link href={`/${locale}/contact`}>
              <button className="mb-4 rounded-lg px-6 py-4 gap-2 bg-secondary text-base">
                {t('contactButton')}
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Image src={imgOne} alt="Image 1" className="w-full h-48 object-cover md:h-auto" />
          </motion.div>
        </div>

        {/* Middle Column */}
        <motion.div
          className="flex-1 flex items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Image src={imgTwo} alt="Image 2" className="w-full h-48 object-cover md:h-auto" />
        </motion.div>

        {/* Right Column */}
        <motion.div
          className="flex-1 flex flex-col items-end"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Image src={imgThree} alt="Image 3" className="w-full h-48 object-cover md:h-auto" />
        </motion.div>
      </motion.div>

      {/* Services Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-8"
      >
        <p className="font-extrabold text-2xl leading-9 mb-4">{t('xlabservices')}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-4 mb-4">
          {serviceImages.map((img, index) => (
            <Link key={index} href={`/${locale}/${servicePages[index]}`} className="block">
              <motion.div
                className="flex flex-col bg-dropdown rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.2 }}
              >
                <div className="p-6 flex flex-col gap-2">
                  <p className="font-semibold text-lg">{t(`services.${index}.text`)}</p>
                  <p className="text-sm text-textspan">{t(`services.${index}.desc`)}</p>
                </div>
                <div className="relative w-full h-48">
                  <Image src={img} alt={t(`services.${index}.text`)} fill className="object-cover rounded-b-lg" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default XLab;
