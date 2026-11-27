import React, { useState } from "react";
import ContactHero from "../components/contact/ContactHero";
import InquiryForm from "../components/contact/InquiryForm";
import ContactInfo from "../components/contact/ContactInfo";
import SpecializedPortals from "../components/contact/SpecializedPortals";
import FAQ from "../components/contact/FAQ";
import FinalCTA from "../components/contact/FinalCTA";
import SubmissionSuccess from "../components/contact/SubmissionSuccess";

// Backend API URL — Express is running on port 5001
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5001";

export default function ContactPage() {
  const [submittedData, setSubmittedData] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  /**
   * Called by InquiryForm after client-side validation passes.
   * Sends the nested payload to the Express backend and handles the response.
   *
   * @param {object} formPayload - { service, timeline, project: {...}, contact: {...} }
   * @param {Function} setSubmitting - re-enables the submit button on error
   */
  const handleSubmit = async (formPayload, setSubmitting) => {
    setSubmissionError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formPayload),
      });

      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      const isSuccess =
        response.ok &&
        (result?.success === true ||
          (result?.success !== false &&
            typeof result?.message === "string" &&
            /success/i.test(result.message)));

      if (!isSuccess) {
        const errorMsg =
          result?.errors && result.errors.length > 0
            ? result.errors.join(" ")
            : result?.message || "Submission failed. Please try again.";
        setSubmissionError(errorMsg);
        setSubmitting(false);
        document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      // Success — show the success screen only after backend confirms success
      setSubmittedData({
        ...formPayload,
        serverMessage: result?.message,
        referenceNumber: result?.data?.referenceNumber,
        submittedAt: result?.data?.submittedAt,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      // Network error — backend not running or unreachable
      setSubmissionError(
        "Submission failed: unable to reach the server on port 5001. Please try again."
      );
      setSubmitting(false);
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmissionError("");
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
                  {/* Server error banner — shown only when backend returns an error */}
                  {submissionError && (
                    <div
                      role="alert"
                      className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
                    >
                      <span className="material-symbols-outlined shrink-0 !text-[20px]" aria-hidden="true">
                        error
                      </span>
                      <span>{submissionError}</span>
                    </div>
                  )}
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
