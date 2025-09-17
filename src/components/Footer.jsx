'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';

const Footer = () => {
  const t = useTranslations('Footer');
  const locale = useLocale(); // جلب اللغة الحالية

  const footerLinks = [
    { key: 'home', href: '/' },
    { key: 'oil', href: '/oil' },
    { key: 'xlab', href: '/xlab' },
    { key: 'electricity', href: '/electricity' },
    { key: 'education', href: '/education' },
    { key: 'telecommunication', href: '/telecommunication' },
    { key: 'water', href: '/water' },
    { key: 'civil', href: '/civil' },
    { key: 'realestate', href: '/realestate' },
    { key: 'logistic', href: '/logistic' },
    { key: 'healthcare', href: '/healthcare' },
    { key: 'agriculture', href: '/agriculture' },
  ];

  return (
    <footer className="bg-bg text-base py-10 mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Logo and Description */}
        <div className="flex flex-col items-start gap-4">
          <Image
            src='/images/logodark.png'
            alt="Logo"
            width={160}
            height={50}
          />
          <p className="text-sm text-base max-w-xs">
            {t('description')}
          </p>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm w-full md:w-auto">
          {footerLinks.map(({ key, href }, index) => (
            <Link
              key={index}
              href={`/${locale}${href}`} // إضافة اللغة prefix
              className="hover:text-secondary transition-colors duration-300 ease-in-out"
            >
              {t(`links.${key}`)}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-sm text-white mt-10 opacity-70">
        &copy; {new Date().getFullYear()} endless building. {t('copyright')}
      </div>
    </footer>
  );
};

export default Footer;
