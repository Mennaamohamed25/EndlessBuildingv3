"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

const OurCompany = () => {
  const t = useTranslations("OurCompany");
  const params = useParams();       // get dynamic route params
  const locale = params.locale;     // current locale, e.g., 'en' or 'ar'

  return (
    <div className="w-full mt-4 h-auto bg-secondary">
      <div className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl p-4 text-center md:text-left flex flex-col md:flex-row md:px-8 justify-between items-center gap-4 md:gap-8">

        {/* First Column */}
        <div>
          <p className="font-semibold text-base text-lg md:text-xl leading-relaxed md:leading-[38.4px]">
            {t("text")}
          </p>
        </div>

        {/* Second Column with Button */}
        <div className="w-full md:w-[calc(100%-344px)] p-4 text-center md:text-left flex flex-wrap justify-center md:justify-end gap-4 md:gap-6">
          <Link href={`/${locale}/contact`}>
            <button className="bg-base text-secondary rounded-[8px] px-[24px] py-[24px] gap-[8px] text-[16px]">
              {t("button")}
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OurCompany;
