'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import aiOne from '../../../../public/images/indOne.jpeg';
import aiTwo from '../../../../public/images/indTwo.jpeg';
import aiThree from '../../../../public/images/indThree.jpeg';
import aiFour from '../../../../public/images/indFour.jpeg';
import aiFive from '../../../../public/images/indFive.jpeg';

const aiImages = [aiOne, aiTwo, aiThree, aiFour, aiFive];

export default function AIindustrial() {
  const t = useTranslations('AIindustrial');

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-bold text-primary mb-4">{t('heading')}</h1>
        <p className="text-lg md:text-xl text-textspan">{t('description')}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {aiImages.map((img, index) => (
          <motion.div
            key={index}
            className="relative rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <div
              className="w-full h-64 bg-cover bg-center"
              style={{ backgroundImage: `url(${img.src})` }}
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
              <h2 className="text-lg font-semibold text-white text-center">
                {t(`points.${index}`)}
              </h2>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
