'use client';

import { useState } from "react";
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItems } from "@headlessui/react";
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from './LanguageSwitcher';

export default function NavBar() {
  const t = useTranslations('Nav'); // i18n namespace
  const locale = useLocale();
  const pathname = usePathname();
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    { key: "oil", page: "oil" },
    { key: "xlab", page: "xlab" },
    { key: "electricity", page: "electricity" },
    { key: "education", page: "education" },
    { key: "telecom", page: "telecommunication" },
    { key: "water", page: "water" },
    { key: "civil", page: "civil" },
    { key: "realestate", page: "realestate" },
    { key: "logistic", page: "logistic" },
    { key: "healthcare", page: "healthcare" },
    { key: "agriculture", page: "agriculture" }
  ];

  const isActive = (href) =>
    pathname === `/${locale}/${href}` || (href === '' && pathname === `/${locale}`);

  return (
    <Disclosure as="nav" className="my-6">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 2xl:max-w-screen-2xl">
            <div className="relative flex items-center justify-between">

              {/* Desktop Logo - hidden on mobile */}
              <div className="hidden sm:flex">
                <Link href={`/${locale}`} className="flex items-center">
                  <Image src="/images/logo.svg" alt="Logo" height={48} width={140} />
                </Link>
              </div>

              {/* Desktop navigation */}
              <div className="hidden sm:flex sm:items-center sm:space-x-4 sm:ms-6 flex-grow">
                <Link
                  href={`/${locale}`}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive('') ? 'text-secondary' : 'text-primary-300 hover:text-secondary'
                  }`}
                >
                  {t('home')}
                </Link>

                <Link
                  href={`/${locale}/about`}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive('about') ? 'text-secondary' : 'text-primary-300 hover:text-secondary'
                  }`}
                >
                  {t('about')}
                </Link>

                {/* Services dropdown */}
                <Menu as="div" className="relative">
                  {({ open }) => (
                    <>
                      <MenuButton
                        className={`inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition ${
                          pathname.includes('/services')
                            ? 'text-secondary'
                            : 'text-primary hover:text-secondary focus:outline-none focus:border-transparent'
                        }`}
                      >
                        {t('services')}
                        <ChevronDownIcon className={`ms-2 h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} />
                      </MenuButton>

                      <MenuItems
                        className={`absolute z-30 mt-7 w-[1000px] bg-dropdown border border-gray-300 rounded-lg shadow-lg p-4 grid grid-cols-3 gap-3 focus:outline-none
                          ${locale === 'ar' ? 'right-1/2 transform translate-x-1/4' : 'left-1/2 transform -translate-x-1/4'}`}
                      >
                        {services.map(service => (
                          <Link
                            key={service.key}
                            href={`/${locale}/${service.page}`}
                            className={`block px-3 py-2 rounded-md text-sm transition ${
                              selectedService === service.page
                                ? 'bg-secondary text-white'
                                : 'text-primary hover:bg-secondary hover:text-white'
                            } ${locale === 'ar' ? 'text-right' : 'text-left'}`}
                            onClick={() => setSelectedService(service.page)}
                          >
                            {t(`servicesList.${service.key}`)}
                          </Link>
                        ))}
                      </MenuItems>
                    </>
                  )}
                </Menu>
              </div>

              {/* Desktop LanguageSwitcher + Contact */}
              <div className="hidden sm:flex sm:ms-6 items-center gap-4">
                <LanguageSwitcher />
                <Link
                  href={`/${locale}/contact`}
                  className="rounded-md bg-main text-white px-6 py-4 hover:bg-secondary transition focus:outline-none"
                >
                  {t('contact')}
                </Link>
              </div>

              {/* Mobile header */}
              <div className="sm:hidden relative flex items-center w-full px-4 py-2">

                {/* Logo */}
                <Link
                  href={`/${locale}`}
                  className={`z-10 ${locale === 'ar' ? 'ml-auto' : 'mr-auto'}`}
                >
                  <Image src="/images/logo.svg" alt="Logo" height={40} width={120} />
                </Link>

                {/* LanguageSwitcher always centered */}
               <div className="flex-1 flex justify-center z-50">
    <LanguageSwitcher />
  </div>

                {/* Hamburger */}
                <DisclosureButton
                  className={`p-2 rounded-md text-primary hover:bg-secondary hover:text-white focus:ring-2 focus:ring-inset focus:ring-white z-10
                    ${locale === 'ar' ? 'mr-auto' : 'ml-auto'}`}
                >
                  {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
                </DisclosureButton>

              </div>

            </div>
          </div>

          {/* Mobile menu panel */}
          <DisclosurePanel className="sm:hidden mt-2 px-2 space-y-1">
            <DisclosureButton as={Link} href={`/${locale}`} className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:bg-gray-100">
              {t('home')}
            </DisclosureButton>
            <DisclosureButton as={Link} href={`/${locale}/about`} className="block px-3 py-2 rounded-md text-base font-medium text-primary hover:bg-gray-100">
              {t('about')}
            </DisclosureButton>

            {/* Services dropdown inside mobile menu */}
            <Disclosure>
              {({ open }) => (
                <>
                  <DisclosureButton className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-primary hover:bg-gray-100 rounded-md">
                    {t('services')}
                    <ChevronDownIcon className={`h-5 w-5 ${open ? 'rotate-180' : ''}`} />
                  </DisclosureButton>
                  <DisclosurePanel className="space-y-1 pl-4">
                    {services.map(service => (
                      <DisclosureButton
                        key={service.key}
                        as={Link}
                        href={`/${locale}/${service.page}`}
                        className="block px-3 py-2 rounded-md text-sm text-primary hover:bg-secondary hover:text-white"
                      >
                        {t(`servicesList.${service.key}`)}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </>
              )}
            </Disclosure>

            <DisclosureButton
              as={Link}
              href={`/${locale}/contact`}
              className="block px-3 py-2 rounded-md bg-main text-white hover:bg-secondary"
            >
              {t('contact')}
            </DisclosureButton>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
