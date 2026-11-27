import React from 'react';

export default function SpecializedPortals() {
  return (
    <div className="mt-8">
      <div className="mb-6 h-px bg-slate-900/[0.08]" aria-hidden="true" />

      <div className="mb-[18px]">
        <div className="mb-2 inline-flex items-center gap-[7px] text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-[#006067]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#006067] opacity-45" aria-hidden="true" />
          SPECIALIZED PORTALS
        </div>
        <p className="text-[12.5px] leading-[1.55] text-gray-500">
          Seeking educational paths or joining our engineering lab?
        </p>
      </div>

      <div className="flex flex-col">
        <a
          href="https://www.cynbit.in/bitelevate"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-3 border-b border-slate-900/[0.08] px-1 py-[15px] text-gray-900 no-underline transition-colors duration-200 hover:text-[#006067]"
        >
          <span className="material-symbols-outlined shrink-0 !text-[19px] text-[#006067]">
            school
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
            BITELEVATE PROGRAM
          </span>
          <span className="material-symbols-outlined ml-auto !text-[18px] text-[#006067] transition-transform duration-200 group-hover:translate-x-[5px]">
            arrow_forward
          </span>
        </a>

        <a
          href="https://www.cynbit.in/careers"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-3 border-b border-slate-900/[0.08] px-1 py-[15px] text-gray-900 no-underline transition-colors duration-200 hover:text-[#006067]"
        >
          <span className="material-symbols-outlined shrink-0 !text-[19px] text-[#0a62ad]">
            work_outline
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
            JOIN THE TEAM
          </span>
          <span className="material-symbols-outlined ml-auto !text-[18px] text-[#0a62ad] transition-transform duration-200 group-hover:translate-x-[5px]">
            arrow_forward
          </span>
        </a>
      </div>
    </div>
  );
}
