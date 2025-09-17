"use client";

import { useRef } from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/solid';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

import ServiceOne from '../../public/images/ServiceOne.png';
import ServiceTwo from '../../public/images/ServiceTwo.png';
import ServiceThree from '../../public/images/ServiceThree.png';
import ServiceFour from '../../public/images/ServiceFour.png';
import ServiceFive from '../../public/images/ServiceFive.png';
import ServiceSix from '../../public/images/ServiceSix.png';
import ServiceSeven from '../../public/images/ServiceSeven.png';
import ServiceEight from '../../public/images/ServiceEight.png';
import ServiceNine from '../../public/images/ServiceNine.png';
import ServiceTen from '../../public/images/ServiceTen.png';
import ServiceElevn from '../../public/images/ServiceElevn.png';

export default function Services() {
  const t = useTranslations('Services');
  const ref = useRef(null);
  const isInView = useInView(ref, { triggerOnce: true, threshold: 0.2 });
  const params = useParams();
  const locale = params?.locale || 'en'; // fallback

  const serviceList = [
    { key: "oil", link: "oil", image: ServiceOne },
    { key: "xlab", link: "xlab", image: ServiceThree },
    { key: "electricity", link: "electricity", image: ServiceTwo },
    { key: "water", link: "water", image: ServiceFour },
    { key: "civil", link: "civil", image: ServiceFive },
    { key: "realestate", link: "realestate", image: ServiceSix },
    { key: "telecommunication", link: "telecommunication", image: ServiceSeven },
    { key: "logistic", link: "logistic", image: ServiceEight },
    { key: "healthcare", link: "healthcare", image: ServiceNine },
    { key: "education", link: "education", image: ServiceTen },
    { key: "agriculture", link: "agriculture", image: ServiceElevn },
  ];

  return (
    <section ref={ref} className="bg-base py-4 px-8 mx-auto max-w-7xl 2xl:max-w-screen-2xl">
      {/* Section Header */}
      <div className="my-4">
        <p className="text-primary text-[24px] font-extrabold pb-3">{t('heading')}</p>
        <p className="text-primary text-[48px] font-medium leading-normal md:text-[36px] sm:text-[30px] xsmall:text-[25px] md:w-[469.33px]">
          {t('subheading')}
        </p>
      </div>

      {/* Services Grid */}
      {isInView && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8">
          {serviceList.map(({ key, link, image }, index) => (
            <motion.div
              key={key}
              className="bg-dropdown rounded-lg p-6 flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img src={image.src} alt={t(`list.${key}`)} loading="lazy" className="w-full h-auto object-cover rounded" />
              <div className="flex justify-between items-center mt-4">
                <h3 className="font-bold text-primary text-base truncate">{t(`list.${key}`)}</h3>
                <Link
                  href={`/${locale}/${link}`} // ✅ prepend locale
                  className="bg-base w-[33px] h-[33px] rounded-full p-[10px] flex items-center justify-center"
                >
                  <ArrowUpRightIcon className="h-4 w-4 text-primary" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
