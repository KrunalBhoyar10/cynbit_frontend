import React, { useState } from 'react';
import ContactHero from '../components/contact/ContactHero';
import InquiryForm from '../components/contact/InquiryForm';
import ContactInfo from '../components/contact/ContactInfo';
import SpecializedPortals from '../components/contact/SpecializedPortals';
import FAQ from '../components/contact/FAQ';
import FinalCTA from '../components/contact/FinalCTA';
import SubmissionSuccess from '../components/contact/SubmissionSuccess';

function generateDemoReference() {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `CYN-DEMO-${randomDigits}`;
}

export default function ContactPage() {
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (formData) => {
    setSubmittedData({
      ...formData,
      referenceNumber: generateDemoReference(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen pt-[68px] sm:pt-20">
      {submittedData ? (
        <SubmissionSuccess data={submittedData} onReset={handleReset} />
      ) : (
        <>
          <ContactHero />
          <section className="scroll-mt-20 bg-[#f0f7f7] py-10 pb-[72px] lg:py-14 lg:pb-24" id="contact-form">
            <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-5 lg:px-7">
              <div className="grid grid-cols-1 items-stretch gap-11 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-9 xl:gap-14">
                <div className="min-w-0">
                  <InquiryForm onSubmit={handleSubmit} />
                </div>
          <aside className="min-w-0 mt-8 lg:mt-20" aria-label="Contact information and specialized portals">
            <ContactInfo />
            <SpecializedPortals />
          </aside>
              </div>
            </div>
          </section>
          <FAQ />
          <FinalCTA />
        </>
      )}
    </div>
  );
}
