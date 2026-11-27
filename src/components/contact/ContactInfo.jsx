import React from 'react';

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-9">
      {/* Top stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="flex min-h-[148px] flex-col justify-between rounded-[26px] border border-slate-900/[0.04] bg-[#e9efef] p-[18px] shadow-[0_12px_28px_-12px_rgba(15,23,42,0.12)] transition-all duration-200 hover:-translate-y-[3px] sm:min-h-[168px] sm:p-[22px] sm:pb-6">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#006067]/[0.12] text-[#006067]">
            <span className="material-symbols-outlined !text-[19px]">timer</span>
          </div>
          <div className="flex flex-col gap-[3px]">
            <div className="text-[1.75rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-gray-900">
              24<span className="ml-[1px] text-[0.95rem] font-bold">H</span>
            </div>
            <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-gray-500">
              RESPONSE SYNC
            </div>
          </div>
        </div>

        <div className="flex min-h-[148px] flex-col justify-between rounded-[26px] bg-[#0a62ad] p-[18px] text-white shadow-[0_16px_34px_-10px_rgba(10,98,173,0.48)] transition-all duration-200 hover:-translate-y-[3px] sm:min-h-[168px] sm:p-[22px] sm:pb-6">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-white/[0.22] text-white">
            <span className="material-symbols-outlined !text-[19px]">emergency</span>
          </div>
          <div className="flex flex-col gap-[3px]">
            <div className="text-[1.5rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-white">
              Global
            </div>
            <div className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/80">
              DELIVERY HUB
            </div>
          </div>
        </div>
      </div>

      {/* Contact details */}
      <div className="flex flex-col gap-[26px]">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e6eded]">
            <span className="material-symbols-outlined !text-[20px] text-gray-600">
              alternate_email
            </span>
          </div>
          <div>
            <div className="mb-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-cynbit-700">
              MAIL US AT:
            </div>
            <a
              href="mailto:opportunities@cynbit.in"
              className="block break-words text-[15.5px] font-bold leading-[1.4] text-gray-900 no-underline transition-colors duration-150 hover:text-[#006067]"
            >
              opportunities@cynbit.in
            </a>
            <a
              href="mailto:support@cynbit.in"
              className="mt-0.5 block text-sm font-medium leading-[1.45] text-gray-500 no-underline transition-colors duration-150 hover:text-[#006067]"
            >
              support@cynbit.in
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e6eded]">
            <span className="material-symbols-outlined !text-[20px] text-gray-600">call</span>
          </div>
          <div>
            <div className="mb-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-cynbit-700">
              CONTACT US AT:
            </div>
            <a
              href="tel:+918947962667"
              className="block text-[15.5px] font-bold leading-[1.4] text-gray-900 no-underline transition-colors duration-150 hover:text-[#006067]"
            >
              +91 89479 62667
            </a>
            <a
              href="tel:+917891209777"
              className="mt-0.5 block text-sm font-medium leading-[1.45] text-gray-500 no-underline transition-colors duration-150 hover:text-[#006067]"
            >
              +91 78912 09777
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ece9e3]">
            <span className="material-symbols-outlined !text-[20px] text-[#6b645c]">
              location_on
            </span>
          </div>
          <div>
            <div className="mb-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#b47e44]">
              ADDRESS:
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=32%2F115+Pratap+Nagar+Jaipur+RJ+302033"
              target="_blank"
              rel="noreferrer"
              className="block text-[15.5px] font-bold leading-[1.4] text-gray-900 no-underline transition-colors duration-150 hover:text-[#006067]"
            >
              32/115 Pratap Nagar,
              <br />
              Jaipur, RJ 302033
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
