import React from 'react';

export default function FinalCTA() {
  return (
    <section
      className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-10 my-6 py-[70px] sm:py-[100px]"
      style={{ background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 50%, #0f766e 100%)' }}
    >
      <div
        className="pointer-events-none absolute -right-[100px] -top-[200px] h-[600px] w-[600px]"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, transparent 70%)',
        }}
      />
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="relative mx-auto max-w-[760px] text-center">
          <h2 className="mb-6 text-[clamp(2.5rem,7vw,5rem)] font-black leading-[1.05] tracking-[-0.03em] text-white">
            Ready to <br /> construct?
          </h2>
          <p className="mx-auto mb-10 max-w-[560px] text-[17px] leading-[1.7] text-white/80">
            Join the visionaries who trust Cynbit to architect their technical futures.
            Our engineering lab is ready for your challenge.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.cynbit.in/services"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-transparent bg-white px-[26px] py-3.5 text-[15px] font-bold text-cynbit-700 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.25)] sm:px-8 sm:py-4"
            >
              View Services
              <span className="material-symbols-outlined !text-[20px] transition-transform duration-200 group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
            <a
              href="https://www.cynbit.in/case-studies"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] border-white/40 bg-transparent px-[26px] py-3.5 text-[15px] font-bold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/[0.12] sm:px-8 sm:py-4"
            >
              Our Impact
              <span className="material-symbols-outlined !text-[20px] transition-transform duration-200 group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
