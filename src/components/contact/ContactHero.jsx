import React from 'react';

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#f0f7f7] pb-[50px] pt-[100px] sm:pb-[70px] sm:pt-[110px] lg:pb-[100px] lg:pt-[130px]">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute -top-[120px] left-1/2 h-[360px] w-[700px] -translate-x-1/2"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse, rgba(15, 118, 110, 0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-5">
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2.5 self-start rounded-full bg-[#F5E6D3] px-5 py-2.5 shadow-[0_2px_12px_rgba(139,90,43,0.12)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#8B5A2B]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[#3d2b1a]">
                Inquiry Hub
              </span>
            </div>

            <h1 className="text-[clamp(2.6rem,10vw,3.7rem)] font-black leading-[1.05] tracking-[-0.03em] text-gray-900 sm:text-[clamp(2.7rem,5.5vw,4.7rem)]">
              Start Your Next
              <br />
              <span className="font-black italic text-cynbit-700">Project</span> With
              <br />
              Us
            </h1>

            <p className="max-w-full text-[19px] leading-[1.7] text-gray-500 lg:max-w-[540px]">
              Whether you&apos;re building a product, automating operations, or scaling
              digitally, Our architects are ready to design the solution that scales
              with your ambition. The Cynbit team is ready to help.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-3 sm:gap-5">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-cynbit-700 px-6 py-3.5 text-[15px] font-bold text-white no-underline shadow-lg transition-all hover:-translate-y-0.5 hover:bg-cynbit-600 hover:shadow-xl sm:px-9 sm:py-5 sm:text-lg"
              >
                Write us
                <span className="material-symbols-outlined text-[22px]">arrow_forward</span>
              </a>
              <a
                href="#contact-form"
                className="inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-[15px] font-bold text-gray-900 no-underline shadow-lg ring-1 ring-gray-200 transition-all hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-xl sm:px-9 sm:py-5 sm:text-lg"
              >
                Secure Voice Line
              </a>
            </div>
          </div>

          <div className="relative hidden min-h-[380px] lg:block xl:min-h-[460px]">
            <div
              className="pointer-events-none absolute left-[38%] top-[32%] h-[2px] w-[55%]"
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(90deg, rgba(15,118,110,0) 0%, rgba(15,118,110,0.25) 20%, rgba(15,118,110,0.25) 80%, rgba(15,118,110,0) 100%)',
              }}
            >
              <span className="absolute -top-[18px] left-[42%] flex h-9 w-9 animate-[nodePulse_3s_ease-in-out_infinite] items-center justify-center rounded-full border border-cynbit-700/20 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.08)]">
                <span className="material-symbols-outlined text-[16px] text-cynbit-600">
                  hub
                </span>
              </span>
            </div>

            <div className="absolute left-[5%] top-[10%] z-30 animate-[floatTrust_5s_ease-in-out_infinite] rounded-[2.5rem] border border-white/30 bg-white/40 p-6 shadow-sunlight backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5D9B8] shadow-lg">
                  <span className="material-symbols-outlined text-xl text-[#8B5A2B]">
                    verified_user
                  </span>
                </div>
                <div className="text-left">
                  <div className="text-[9px] font-black uppercase tracking-tight text-gray-400">
                    Status
                  </div>
                  <div className="text-[11px] font-bold text-cynbit-700">100% Trust</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-[8%] right-[2%] z-30 w-56 animate-[floatIntel_5.5s_ease-in-out_0.6s_infinite] rounded-[2.5rem] border border-white/30 bg-white/40 p-6 shadow-sunlight backdrop-blur-xl">
              <div className="mb-3 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cynbit-700 shadow-lg">
                  <span className="material-symbols-outlined text-xl text-white">
                    psychology
                  </span>
                </div>
                <div className="text-left">
                  <div className="text-[9px] font-black uppercase tracking-tight text-cynbit-700">
                    Intelligence
                  </div>
                </div>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-cynbit-700/10">
                <div
                  className="h-full animate-[intelligencePulse_2.5s_ease-in-out_infinite] rounded-full bg-cynbit-700"
                  style={{ width: '83.9311%', boxShadow: '0 0 10px rgba(15,118,110,0.5)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
