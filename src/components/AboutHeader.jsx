"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

const Aboutus = () => {
  const t = useTranslations("Aboutus");
  const params = useParams();
  const locale = params.locale;

  return (
    <header className="relative w-[98%] mx-auto bg-cover bg-center xs:h-auto sm:h-auto md:h-screen lg:h-screen rounded-[16px]">
      <Image
        src="/images/aboutus.jpg"
        alt={t("heading")}
        fill
        priority
        className="object-cover rounded-[16px]"
      />
      <div className="bg-black/50 absolute inset-0 rounded-[16px]" />

      <div className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl relative z-10 h-full flex justify-start py-[5rem]">
        <div className="flex flex-col justify-center items-start h-full text-start xs:w-full sm:px-2 sm:w-full md:w-[778px]">
          <p className="text-white font-semibold mb-4 text-[30px] leading-[30px] sm:text-[24px] sm:leading-[28px] md:text-[46px] md:leading-[48px] lg:text-[64px] lg:leading-[72px]">
            {t("heading")}
          </p>
          <p className="text-textspan text-lg mb-4 xs:text-sm">{t("description")}</p>
          <Link href={`/${locale}/contact`}>
            <button className="bg-main text-white rounded-[8px] py-[12px] px-[16px] gap-[8px] text-sm md:py-3 md:px-6 sm:py-2 sm:px-4 hover:bg-secondary transition duration-300 ease-in-out">
              {t("button")}
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Aboutus;
