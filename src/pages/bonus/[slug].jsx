import fs from "fs";
import path from "path";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BonusStats, { useBonusStats } from "@/components/BonusStats";
import { bonuses } from "@/json/bonuses";

export function getStaticPaths() {
  const paths = bonuses
    .filter(({ file }) => fs.existsSync(path.join(process.cwd(), "public", file)))
    .map(({ slug }) => ({ params: { slug } }));
  return { paths, fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { bonus: bonuses.find(({ slug }) => slug === params.slug) } };
}

// Draws every page of the PDF onto the website, so it reads the same on phones and computers.
const PdfPages = ({ file, title }) => {
  const container = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    let task;
    const target = container.current;

    (async () => {
      try {
        const pdfjs = await import(/* webpackIgnore: true */ "/pdfjs/pdf.min.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
        task = pdfjs.getDocument({ url: `/${file}`, isEvalSupported: false });
        const pdf = await task.promise;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        for (let number = 1; number <= pdf.numPages && !cancelled; number++) {
          const page = await pdf.getPage(number);
          const scale = (target.clientWidth / page.getViewport({ scale: 1 }).width) * ratio;
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.className = "w-full h-auto rounded bg-white shadow-md";
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `${title}, page ${number} of ${pdf.numPages}`);
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
          if (cancelled) return;
          target.appendChild(canvas);
          setStatus("ready");
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      task?.destroy();
      target.replaceChildren();
    };
  }, [file, title]);

  return (
    <>
      {status === "loading" && <p className="text-center font-poppins text-sm text-gray-500">Opening…</p>}
      <div ref={container} className="flex flex-col gap-4" />
      <p className="mt-6 text-center font-poppins text-xs text-gray-500">
        {status === "error" ? "This page couldn’t be shown here. " : "Trouble reading? "}
        <a href={`/${file}`} target="_blank" rel="noopener noreferrer" className="underline">Open the PDF</a>
      </p>
    </>
  );
};

const BonusReader = ({ bonus }) => {
  const statsProps = useBonusStats(bonus.slug);

  return (
    <div className="w-full min-h-screen bg-[#F8F3EC]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 pt-24 sm:pt-36 pb-16">
        <Link href="/bonus" className="font-poppins text-sm text-gray-500 hover:text-[#1f1e2c]">← All bonuses</Link>
        <header className="mt-4 mb-8 flex flex-col items-center gap-3 text-center">
          <h1 className="font-adobejenson text-3xl sm:text-5xl text-[#1f1e2c]">{bonus.title}</h1>
          <BonusStats slug={bonus.slug} {...statsProps} />
        </header>
        <PdfPages key={bonus.file} file={bonus.file} title={bonus.title} />
      </main>
    </div>
  );
};

export default BonusReader;
