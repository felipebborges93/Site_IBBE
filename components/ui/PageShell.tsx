import React from "react";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

interface PageShellProps {
  eyebrow: string;
  title: string;
  accent?: string;
  intro: string;
  children: React.ReactNode;
}

export function PageShell({ eyebrow, title, accent, intro, children }: PageShellProps) {
  return (
    <div className="bg-gelo-light pt-10 pb-20 min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[44px] py-2 text-xs sm:text-sm font-bold text-cobalto hover:text-marinho uppercase tracking-wider transition-colors motion-reduce:transition-none"
        >
          <ArrowLeft aria-hidden="true" className="w-4 h-4" weight="bold" />
          <span>Página inicial</span>
        </Link>

        <header className="border-b border-marinho/15 pb-10 mt-6 mb-12">
          <span className="text-xs font-bold text-cobalto uppercase tracking-widest block mb-3">{eyebrow}</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-marinho tracking-tight leading-tight">
            {title}
            {accent ? (
              <>
                {" "}
                <span className="font-script text-cobalto italic font-extrabold text-5xl sm:text-6xl">{accent}</span>
              </>
            ) : null}
          </h1>
          <p className="mt-6 text-lg text-marinho/80 max-w-2xl leading-relaxed">{intro}</p>
        </header>

        {children}
      </div>
    </div>
  );
}
