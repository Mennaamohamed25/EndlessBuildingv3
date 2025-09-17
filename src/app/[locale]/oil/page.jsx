"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl"; // 👈

import oilServiceOne from "../../../../public/images/oilServiceOne.png";
import oilServiceTwo from "../../../../public/images/oilServiceTwo.png";
import oilServiceThree from "../../../../public/images/oilServiceThree.png";
import oilOne from "../../../../public/images/oilOne.png";
import oilTwo from "../../../../public/images/oilTwo.png";
import oilThree from "../../../../public/images/oilThree.png";
import oilFour from "../../../../public/images/oilFour.png";

export default function OilPage() {   // 👈 Page لازم تبقى default export
  const t = useTranslations("OilPage");
  const ref = useRef(null);
  const inView = useInView(ref, { triggerOnce: true, threshold: 0.2 });

  const services = t.raw("services"); // 👈 تجيب الـ array كلها من JSON

  return (
    <div ref={ref} className="mx-auto max-w-7xl px-8 2xl:max-w-screen-2xl">
      {/* Heading + Paragraph + Button */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col gap-6 md:flex-row md:gap-8"
      >
        <div className="flex flex-col space-y-4 mt-8 md:mt-8" style={{ flexBasis: "40%" }}>
          <motion.div>
            <h2 className="text-4xl text-secondary font-semibold mb-4 leading-hero">
              {t("heading")}
            </h2>
            <p
              className="text-textspan mb-4"
              style={{ fontSize: "14px", lineHeight: "1.5rem" }}
            >
              {t("paragraph")}
            </p>
            <Link href="/contact">
              <button className="mb-4 rounded-lg px-6 py-4 gap-2 bg-secondary text-base text-white">
                {t("button")}
              </button>
            </Link>
          </motion.div>

          <motion.div>
            <Image
              src={oilServiceOne}
              alt="Oil setup"
              className="w-full h-48 object-cover md:h-auto"
            />
          </motion.div>
        </div>

        <motion.div className="flex-1 flex items-center">
          <Image
            src={oilServiceTwo}
            alt="Oil logistics"
            className="w-full h-48 object-cover md:h-auto"
          />
        </motion.div>

        <motion.div className="flex-1 flex flex-col items-end">
          <Image
            src={oilServiceThree}
            alt="Pipeline construction"
            className="w-full h-48 object-cover md:h-auto"
          />
          <p className="mt-4 mb-10 text-gray-700 mr-auto">
            {t("tagline")}
          </p>
        </motion.div>
      </motion.div>

      {/* Services */}
      <motion.div>
        <p className="font-extrabold text-2xl leading-9">{t("servicesHeading")}</p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-6 mt-4 mb-4">
          {services.map((s, idx) => (
            <motion.div key={idx} className="flex flex-col flex-1">
              <div className="bg-dropdown p-6 rounded-t-lg h-full">
                <p className="mb-2 font-semibold">{s.title}</p>
                <p className="text-textspan text-sm">{s.desc}</p>
              </div>
              <Image
                src={[oilOne, oilTwo, oilThree, oilFour][idx]} // 👈 الصور حسب الترتيب
                alt={`Service ${idx + 1}`}
                className="w-full h-auto object-cover rounded-b-lg flex-grow"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
