'use client';

import { useState, useRef } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/20/solid';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';

export default function Accordion() {
  const t = useTranslations('Accordion');
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.2 });

  const toggleAccordion = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <div className="bg-dropdown py-2 mb-4">
      {/* Section title */}
      <p className="font-semibold text-2xl leading-[51.2px] text-center my-5">
        {t('sectionTitle')}
      </p>

      <div
        className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl py-6 grid grid-cols-12 gap-6 bg-dropdown"
        ref={ref}
      >
        {inView && (
          <div className="col-span-12 md:col-span-8 rounded-lg overflow-hidden">
            {[0, 1, 2, 3].map((index) => (
              <motion.div
                key={index}
                className="bg-base my-5 rounded-lg"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button
                  className="flex items-center justify-between w-full p-4 text-gray-800"
                  onClick={() => toggleAccordion(index)}
                >
                  <span>{t(`items.${index}.title`)}</span>
                  {openIndex === index ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openIndex === index ? 'auto' : 0, opacity: openIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="p-4 text-textspan">
                    <p>{t(`items.${index}.content`)}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Image */}
        <div className="col-span-12 md:col-span-4 relative">
          <img
            src="/images/accordions.png"
            alt="Accordion illustration"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
