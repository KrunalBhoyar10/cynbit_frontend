import React from 'react';

const FAQS = [
  {
    question: 'HOW CAN I START A PROJECT WITH CYNBIT?',
    answer:
      "You can start by reaching out via email or phone. We'll schedule an initial discovery call to understand your requirements and architectural needs.",
  },
  {
    question: 'DO YOU OFFER CUSTOM AI AUTOMATION SOLUTIONS?',
    answer:
      'Yes, we specialize in building custom AI agents, LLM integrations, and automated business workflows tailored to your specific operations.',
  },
  {
    question: 'WHERE IS CYNBIT TECHNOLOGIES LOCATED?',
    answer:
      'Our core engineering hub is located in Pratap Nagar, Jaipur, Rajasthan, but we serve visionaries and enterprises globally.',
  },
  {
    question: 'CAN I JOIN THE BITELEVATE PROGRAM?',
    answer:
      'Absolutely! BitElevate is our flagship training initiative. You can find more details on the BitElevate page or contact us directly for enrollment information.',
  },
];

export default function FAQ() {
  return (
    <section className="bg-[#f0f7f7] py-[60px] sm:py-20">
      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6">

        {/* Badge */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F5E6D3] px-5 py-2.5 shadow-[0_2px_12px_rgba(139,90,43,0.12)]">
            <span className="h-2 w-2 rounded-full bg-[#8B5A2B]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#3d2b1a]">
              Technical FAQ
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="mb-14 text-center text-[clamp(2.2rem,5vw,3.5rem)] font-black leading-[1.1] tracking-[-0.02em]">
          <span className="text-gray-900">COMMON </span>
          <span className="italic text-cynbit-700">INQUIRIES</span>
          <span className="text-gray-900">.</span>
        </h2>

        {/* 2×2 Grid Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {FAQS.map((item) => (
            <div
              key={item.question}
              className="rounded-[20px] bg-white/25 p-7 shadow-[0_1px_8px_rgba(15,23,42,0.03)] ring-1 ring-gray-900/[0.04] transition-shadow hover:shadow-[0_2px_12px_rgba(15,23,42,0.06)]"
            >
              <h3 className="mb-3 text-[13px] font-black uppercase leading-[1.4] tracking-[0.03em] text-gray-900">
                {item.question}
              </h3>
              <p className="text-[14.5px] leading-[1.75] text-gray-500">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
