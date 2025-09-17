"use client";

import { useTranslations } from "next-intl";

export default function AboutusMain() {
  const t = useTranslations("AboutusMain"); // namespace in JSON

  return (
    <section className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl py-4 bg-base text-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Column 1 - Custom Background Color */}
        <div className="bg-[#50808C] py-[5rem] px-[8px] text-[#FFF] items-center rounded-lg shadow-md">
          <p>{t("column1")}</p>
        </div>

        {/* Column 2 */}
        <div className="bg-[#F0F4FA] py-[5rem] px-[8px] items-center rounded-lg shadow-md">
          <p>{t("column2")}</p>
        </div>

        {/* Column 3 */}
        <div className="bg-[#F0F4FA] py-[5rem] px-[8px] items-center rounded-lg shadow-md">
          <p>{t("column3")}</p>
        </div>

      </div>
    </section>
  );
}
