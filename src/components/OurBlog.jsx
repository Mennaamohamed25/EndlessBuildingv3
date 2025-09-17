'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';

import OurblogOne from '../../public/images/OurblogOne.png';
import OurblogTwo from '../../public/images/OurblogTwo.png';
import OurblogThree from '../../public/images/OurblogThree.png';

const images = [
  { src: OurblogOne },
  { src: OurblogTwo },
  { src: OurblogThree },
];

const OurBlog = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.2 });
  const t = useTranslations('OurBlog');
  const locale = useLocale();

  // هنا بقى عندك الـ posts
  const posts = t.raw('posts');

  return (
    <div
      className="py-6 mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl my-4"
      ref={ref}
    >
      {/* Header section */}
<div
  className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4"
>
  {/* النص */}
  <motion.p
    className=" text-primary 
  text-[25px] font-medium leading-[30px] 
  md:text-[30px] md:leading-[54px] 
  text-center md:text-start

  break-words "
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
    transition={{ duration: 0.5 }}
  >
    {t('header')}
  </motion.p>

  {/* الزرار */}
  <motion.div
    className="mt-4 md:mt-0"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
    transition={{ duration: 0.5, delay: 0.1 }}
  >
    <Link href={`/${locale}/contact`}>
      <button className="w-[190px] h-[56px] rounded-[8px] py-[16px] px-[24px] bg-main text-white">
        {t('button')}
      </button>
    </Link>
  </motion.div>
</div>


      {/* Images grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* أول post */}
        <motion.div
          className="flex flex-col"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-dropdown rounded-t-lg p-6 flex flex-col justify-between">
            <p className="text-primary font-extrabold text-[16px] sm:text-[20px] leading-[24px] sm:leading-[34px]">
              {posts[0].description}
            </p>
            <p className="text-textspan mt-4 text-sm">{posts[0].text}</p>
          </div>
          <Image
            src={images[0].src}
            alt={posts[0].alt}
            className="rounded-b-lg w-full h-auto object-cover"
            priority
          />
        </motion.div>

        {/* باقي الـposts */}
        <div className="flex flex-col space-y-4">
          {posts.slice(1).map((post, index) => (
            <motion.div
              key={index}
              className="flex flex-col"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              <div className="flex-grow bg-dropdown rounded-t-lg p-6 flex flex-col justify-between">
                <p className="text-primary font-extrabold text-[16px] sm:text-[20px] leading-[24px] sm:leading-[34px]">
                  {post.description}
                </p>
                <p className="text-textspan mt-4 text-sm">{post.text}</p>
                {post.textTwo && (
                  <p className="text-textspan mt-4 text-sm">{post.textTwo}</p>
                )}
              </div>
              <Image
                src={images[index + 1].src}
                alt={post.alt}
                className="rounded-b-lg w-full h-auto object-cover"
                priority
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurBlog;
