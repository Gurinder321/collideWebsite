import fs from "fs";
import path from "path";
import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BonusStats, { useBonusStats } from "@/components/BonusStats";
import { bonuses } from "@/json/bonuses";

export async function getStaticProps() {
  const items = bonuses.map((bonus) => ({
    ...bonus,
    available: fs.existsSync(path.join(process.cwd(), "public", bonus.file)),
  }));
  return { props: { items } };
}

const rowClass = "flex items-center justify-between gap-4 rounded-xl border px-5 py-4 sm:px-6 sm:py-5";

const Bonuses = ({ items }) => {
  const statsProps = useBonusStats();

  return (
    <div className="w-full min-h-screen bg-[#F8F3EC]">
      <Navbar />

      <main className="px-6 sm:px-12 lg:px-20 pt-24 sm:pt-36 pb-16">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="font-adobejenson text-5xl sm:text-7xl text-[#1f1e2c]">Bonus</h1>
          <span className="mx-auto mt-4 block h-[2px] w-16 bg-[#d394e2]" />
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-12 sm:mt-16 w-full max-w-md"
        >
          <h2 className="font-adobejenson text-3xl sm:text-4xl text-[#1f1e2c]">Off the Ice</h2>

          <ul className="mt-6 flex flex-col gap-4">
            {items.map(({ slug, title, file, available }) => (
              <li key={file}>
                {available ? (
                  <div className="rounded-xl border border-[#eec5f8] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#d394e2] hover:shadow-md">
                    <Link href={`/bonus/${slug}`} className="group flex items-center justify-between gap-4 px-5 pt-4 sm:px-6 sm:pt-5">
                      <span>
                        <span className="block font-kievitSerif text-lg sm:text-xl text-[#1f1e2c]">{title}</span>
                        <span className="block font-poppins text-xs text-gray-500">Read now</span>
                      </span>
                      <FiArrowRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-[#d394e2] transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                    <div className="min-h-[3rem] px-5 py-2 sm:px-6">
                      <BonusStats slug={slug} {...statsProps} />
                    </div>
                  </div>
                ) : (
                  <div className={`${rowClass} border-dashed border-gray-300`}>
                    <span>
                      <span className="block font-kievitSerif text-lg sm:text-xl text-gray-500">{title}</span>
                      <span className="block font-poppins text-xs text-gray-500">Coming soon</span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </motion.section>
      </main>
    </div>
  );
};

export default Bonuses;
