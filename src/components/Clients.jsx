'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

// import images
import client1 from '../../public/images/client1.png';
import client2 from '../../public/images/client2.png';
import client3 from '../../public/images/client3.png';
import client4 from '../../public/images/client4.png';

const imagesMap = { client1, client2, client3, client4 };

const Client = () => {
  const t = useTranslations('Clients'); // namespace 'Clients'

  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.2 });

  // هنا بنجيب keys العملاء مباشرة لأن next-intl ما بترجع object عند t()
  const testimonialKeys = ['client1', 'client2', 'client3', 'client4'];

  return (
    <section className="w-full py-12 bg-dropdown">
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-secondary">{t('title')}</h2>
      </div>

      {/* Testimonials Grid */}
      <div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6"
      >
        {testimonialKeys.map((key, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl p-6 shadow-lg text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
            transition={{
              duration: 0.6,
              ease: 'easeInOut',
              delay: index * 0.2,
            }}
          >
            <Image
              src={imagesMap[key]}
              alt={t(`list.${key}.name`)}
              width={80}
              height={80}
              className="mx-auto rounded-full mb-4 object-cover"
            />
            <p className="text-sm text-gray-600 mb-4">
              "{t(`list.${key}.text`)}"
            </p>
            <h4 className="font-semibold text-secondary">
              {t(`list.${key}.name`)}
            </h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Client;
