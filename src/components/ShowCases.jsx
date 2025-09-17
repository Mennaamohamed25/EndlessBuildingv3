'use client';
import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';

export default function ShowCases() {
  const t = useTranslations('ShowCases');
  const categories = t.raw('categories');

  const singleCardCats = categories.filter(cat => cat.items.length === 1);
  const multiCardCats = categories.filter(cat => cat.items.length > 1);

  return (
    <section className="bg-gray-50 py-20 px-8 mx-auto max-w-7xl 2xl:max-w-screen-2xl">
      <h2 className="text-primary text-[24px] font-extrabold pb-3 mb-5">
        {t('heading')}
      </h2>

      {/* الكاتيجورى اللى فيها أكتر من كارت */}
      {multiCardCats.map((cat, idx) => (
        <div key={idx} className="mb-20">
          <div className="flex items-center mb-10">
            <span className="w-1 h-10 bg-main me-4 rounded-full"></span>
            <h3 className="text-3xl font-semibold text-primary">{cat.category}</h3>
          </div>

          <div className="flex flex-wrap justify-start gap-8">
            {cat.items.map((item, i) => (
              <motion.div
                key={i}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition w-full sm:w-[45%] lg:w-[30%] p-8"
                initial={{opacity: 0, y: 40}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.6, delay: i * 0.1}}
              >
                <h4 className="text-xl font-bold text-secondary mb-3">{item.name}</h4>
                <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {/* الكاتيجورى اللى فيها كارت واحد */}
      {singleCardCats.length > 0 && (
        <div className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-start">
            {singleCardCats.map((cat, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-8 w-full sm:w-[95%] lg:w-[95%]"
                initial={{opacity: 0, y: 40}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{duration: 0.6, delay: idx * 0.1}}
              >
                <div className="flex items-center mb-5">
                  <span className="w-1 h-8 bg-main me-3 rounded-full"></span>
                  <h3 className="text-2xl font-semibold text-primary">{cat.category}</h3>
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{cat.items[0].name}</h4>
                <p className="text-gray-600 leading-relaxed text-sm">{cat.items[0].description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
