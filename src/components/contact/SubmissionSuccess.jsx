import React from 'react';

/**
 * Confirmation view rendered after a successful simulated inquiry submission.
 */
export default function SubmissionSuccess({ data, onReset }) {
  const companyMeta = [data.contact.companyName, data.contact.industry]
    .filter(Boolean)
    .join(' • ');

  const summaryItems = [
    {
      icon: 'person',
      label: 'Client',
      value: data.contact.fullName,
      sub: companyMeta || null,
    },
    {
      icon: 'grid_view',
      label: 'Service Required',
      value: data.service,
    },
    {
      icon: 'label',
      label: 'Project Name',
      value: data.project.projectName,
    },
    {
      icon: 'schedule',
      label: 'Expected Timeline',
      value: data.timeline,
    },
    {
      icon: 'email',
      label: 'Email Address',
      value: data.contact.email,
    },
    {
      icon: 'phone',
      label: 'Phone Number',
      value: data.contact.phone,
    },
  ];

  return (
    <section className="relative flex min-h-[90vh] items-start overflow-hidden py-[60px] pb-20">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 10%, black 40%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 10%, black 40%, transparent 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute -top-[60px] left-1/2 h-[300px] w-[500px] -translate-x-1/2"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse, rgba(34, 197, 94, 0.08) 0%, rgba(15, 118, 110, 0.08) 50%, transparent 70%)',
        }}
      />

      <div className="mx-auto w-full max-w-[860px] px-4 sm:px-6">
        <div className="relative z-[1] flex w-full animate-[scaleIn_0.3s_ease_forwards] flex-col items-center gap-7 rounded-[20px] border border-gray-900/10 bg-white px-5 py-7 text-center sm:gap-9 sm:p-12">
          <div className="relative flex h-[88px] w-[88px] items-center justify-center" aria-hidden="true">
            <div className="absolute inset-0 animate-[pulseRing_2s_ease-in-out_infinite] rounded-full border-2 border-green-500/30" />
            <div className="flex h-[72px] w-[72px] animate-[scaleIn_0.4s_cubic-bezier(0.34,1.56,0.64,1)] items-center justify-center rounded-full border-2 border-green-500/40 bg-green-500/10">
              <span
                className="material-symbols-outlined !text-[36px] text-green-500"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3.5">
            <div className="inline-flex items-center gap-1.5 self-center rounded-full border border-cynbit-700/30 bg-cynbit-700/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-cynbit-700">
              <span className="material-symbols-outlined !text-[12px]">verified</span>
              Inquiry Submitted
            </div>
            <h1 className="text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-gray-900 sm:text-[clamp(1.6rem,4vw,2.4rem)]">
              Your inquiry has been{' '}
              <span className="animate-[shimmer_3s_linear_infinite] bg-gradient-to-br from-cynbit-600 via-cynbit-500 to-cynbit-600 bg-[length:200%_auto] bg-clip-text text-transparent">
                successfully submitted!
              </span>
            </h1>
            <p className="max-w-[520px] text-base leading-[1.65] text-gray-600">
              Thank you, <strong className="text-gray-900">{data.contact.fullName}</strong>.
             
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
            {summaryItems.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3 rounded-[10px] border border-gray-900/[0.06] bg-slate-50 px-4 py-3.5 text-left"
              >
                <span className="material-symbols-outlined mt-px shrink-0 !text-[20px] text-cynbit-700">
                  {item.icon}
                </span>
                <div>
                  <div className="mb-[3px] text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
                    {item.label}
                  </div>
                  <div className="text-sm font-semibold text-gray-900">{item.value}</div>
                  {item.sub && <div className="mt-0.5 text-xs text-gray-400">{item.sub}</div>}
                </div>
              </div>
            ))}
          </div>

          <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[6px] border border-gray-900/10 bg-transparent px-5 py-2.5 text-sm font-medium text-gray-900 transition-all duration-200 hover:border-cynbit-600 hover:bg-cynbit-700/10 hover:text-cynbit-700"
              onClick={onReset}
            >
              <span className="material-symbols-outlined !text-[17px]">refresh</span>
              Submit Another Inquiry
            </button>
            <a
              href="https://www.cynbit.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[6px] border border-cynbit-700 bg-cynbit-700 px-7 py-3.5 text-[15px] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-px hover:border-cynbit-600 hover:bg-cynbit-600 hover:shadow-[0_0_24px_rgba(15,118,110,0.25)]"
            >
              Explore Cynbit
              <span className="material-symbols-outlined !text-[17px]">north_east</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
