import React, { useState, useRef, useEffect } from 'react';

const SERVICE_OPTIONS = [
  'Web Development',
  'Mobile App Development',
  'AI & Automation',
  'Backend Development',
  'Cloud Solutions',
  'Digital Marketing',
  'CRM Automation',
  'Other',
];

const TIMELINE_OPTIONS = [
  'Immediately',
  'Within 1 Month',
  'Within 3 Months',
  'Within 6 Months',
  'Flexible',
];

const INITIAL_FORM_DATA = {
  fullName: '',
  email: '',
  companyName: '',
  industry: '',
  phone: '',
  service: '',
  projectName: '',
  timeline: '',
  requiredFeatures: '',
  projectDescription: '',
  privacyAgreed: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHAR_REGEX = /^[+\d\s\-()]+$/;

const BASE_CONTROL_CLASSES =
  'w-full border-[1.5px] border-transparent bg-[#f3f4f6] font-sans text-[13.5px] text-gray-900 placeholder:text-gray-400 transition-all duration-150 hover:bg-[#edeff2] focus:border-[#006067] focus:bg-white focus:shadow-[0_0_0_3px_rgba(0,96,103,0.12)] focus:outline-none';

const ERROR_CONTROL_CLASSES =
  '!border-red-500 !bg-red-50 focus:!bg-white focus:!shadow-[0_0_0_3px_rgba(239,68,68,0.14)]';

/**
 * Validates the Smart Project Inquiry form values.
 * Returns an object keyed by field name with user-facing error messages.
 */
function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedPhone = values.phone.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (
    !PHONE_CHAR_REGEX.test(trimmedPhone) ||
    phoneDigits.length < 8 ||
    phoneDigits.length > 15
  ) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }

  if (!values.service) {
    errors.service = 'Please select a service.';
  }

  if (!values.projectName.trim()) {
    errors.projectName = 'Project name is required.';
  }

  if (!values.timeline) {
    errors.timeline = 'Please select an expected project timeline.';
  }

  if (!values.projectDescription.trim()) {
    errors.projectDescription = 'Project description is required.';
  }

  if (!values.privacyAgreed) {
    errors.privacyAgreed = 'Please agree to the Privacy Policy to continue.';
  }

  return errors;
}

function FieldLabel({ htmlFor, label, required }) {
  return (
    <label
      className="pl-1 text-[10px] font-bold uppercase tracking-[0.08em] text-gray-600"
      htmlFor={htmlFor}
    >
      {label}{' '}
      {required ? (
        <span className="ml-0.5 text-red-600" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="font-semibold text-gray-500">(OPTIONAL)</span>
      )}
    </label>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <div
      id={id}
      className="inline-flex animate-[fadeIn_0.2s_ease] items-center gap-1.5 pl-1.5 text-xs font-medium text-red-600"
      role="alert"
    >
      <span className="material-symbols-outlined shrink-0 !text-[15px]" aria-hidden="true">
        error
      </span>
      {message}
    </div>
  );
}

function TextField({
  name,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  autoComplete,
  inputMode,
  maxLength,
}) {
  const errorId = `${name}-error`;
  return (
    <div className="flex min-w-0 flex-col gap-[7px]">
      <FieldLabel htmlFor={name} label={label} required={required} />
      <input
        id={name}
        name={name}
        type={type}
        className={`h-12 rounded-full px-5 ${BASE_CONTROL_CLASSES} ${
          error ? ERROR_CONTROL_CLASSES : ''
        }`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-required={required || undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        maxLength={maxLength}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function SelectField({
  name,
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
  required = false,
}) {
  const errorId = `${name}-error`;
  return (
    <div className="flex min-w-0 flex-col gap-[7px]">
      <FieldLabel htmlFor={name} label={label} required={required} />
      <div className="relative w-full">
        <select
          id={name}
          name={name}
          className={`h-12 cursor-pointer appearance-none rounded-full pl-5 pr-[42px] ${BASE_CONTROL_CLASSES} ${
            !value ? '!text-gray-400' : ''
          } ${error ? ERROR_CONTROL_CLASSES : ''}`}
          value={value}
          onChange={onChange}
          aria-required={required || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="bg-white text-gray-900">
              {option}
            </option>
          ))}
        </select>
        <span
          className="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 !text-[19px] text-gray-500"
          aria-hidden="true"
        >
          expand_more
        </span>
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function TextareaField({
  name,
  label,
  placeholder,
  value,
  onChange,
  error,
  required = false,
  rows = 3,
  maxLength,
}) {
  const errorId = `${name}-error`;
  return (
    <div className="flex min-w-0 flex-col gap-[7px]">
      <FieldLabel htmlFor={name} label={label} required={required} />
      <textarea
        id={name}
        name={name}
        className={`min-h-[80px] resize-y rounded-[22px] px-5 py-3.5 leading-[1.55] ${BASE_CONTROL_CLASSES} ${
          error ? ERROR_CONTROL_CLASSES : ''
        }`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        aria-required={required || undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        maxLength={maxLength}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

/**
 * Single-page Smart Project Inquiry form ("The Blueprint.") with client-side validation
 * and simulated React-state submission.
 */
export default function InquiryForm({ onSubmit }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleFieldChange = (field) => (e) => {
    const value = field === 'privacyAgreed' ? e.target.checked : e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const target = formRef.current?.querySelector(`[name="${firstErrorField}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.focus({ preventScroll: true });
      }
      return;
    }

    setIsSubmitting(true);
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitting(false);
      onSubmit({
        service: formData.service,
        timeline: formData.timeline,
        project: {
          projectName: formData.projectName.trim(),
          projectDescription: formData.projectDescription.trim(),
          requiredFeatures: formData.requiredFeatures.trim(),
        },
        contact: {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          companyName: formData.companyName.trim(),
          industry: formData.industry.trim(),
          phone: formData.phone.trim(),
          privacyAgreed: formData.privacyAgreed,
        },
      });
    }, 900);
  };

  return (
    <div className="flex flex-col">
      <div className="mb-[18px] inline-flex items-center gap-2 self-start rounded-full border border-[#b4752b]/[0.16] bg-[#fcebd2] px-3.5 py-1.5 shadow-[0_2px_8px_rgba(180,117,43,0.08)]">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#b4752b]" aria-hidden="true" />
        <span className="text-[11.5px] font-semibold tracking-[0.01em] text-[#7c4a15]">
          Project Intelligence
        </span>
      </div>

      <h2 className="mb-3.5 text-[clamp(2.25rem,3.8vw,3rem)] font-black italic leading-[1.08] tracking-[-0.03em] text-gray-900">
        The <span className="text-[#006067]">Blueprint</span>.
      </h2>

      <p className="mb-[30px] max-w-[520px] text-[15px] leading-[1.65] text-[#525d6c]">
        Tell us what you&apos;re building. Our team will analyze your requirements
        and prepare a tailored strategic overview before we connect.
      </p>

      <div className="rounded-[24px] border border-slate-900/[0.03] bg-white px-[18px] py-6 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08),0_4px_16px_-4px_rgba(15,23,42,0.03)] sm:rounded-[28px] sm:p-7 md:rounded-[36px] md:px-[38px] md:pb-[38px] md:pt-9">
        <form ref={formRef} className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2">
            <TextField
              name="fullName"
              label="FULL NAME"
              placeholder="e.g. Alex Rivera"
              value={formData.fullName}
              onChange={handleFieldChange('fullName')}
              error={errors.fullName}
              required
              autoComplete="name"
              maxLength={80}
            />
            <TextField
              name="email"
              label="EMAIL ADDRESS"
              type="email"
              placeholder="alex@example.com"
              value={formData.email}
              onChange={handleFieldChange('email')}
              error={errors.email}
              required
              autoComplete="email"
              inputMode="email"
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2">
            <TextField
              name="companyName"
              label="COMPANY"
              placeholder="Your Organization"
              value={formData.companyName}
              onChange={handleFieldChange('companyName')}
              autoComplete="organization"
              maxLength={80}
            />
            <TextField
              name="industry"
              label="INDUSTRY"
              placeholder="e.g. Fintech, Healthcare"
              value={formData.industry}
              onChange={handleFieldChange('industry')}
              maxLength={80}
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2">
            <TextField
              name="phone"
              label="PHONE NUMBER"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleFieldChange('phone')}
              error={errors.phone}
              required
              autoComplete="tel"
              inputMode="tel"
              maxLength={20}
            />
            <SelectField
              name="service"
              label="SERVICE REQUIRED"
              placeholder="Select a service"
              options={SERVICE_OPTIONS}
              value={formData.service}
              onChange={handleFieldChange('service')}
              error={errors.service}
              required
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2">
            <TextField
              name="projectName"
              label="PROJECT NAME"
              placeholder="e.g. AI Analytics Portal"
              value={formData.projectName}
              onChange={handleFieldChange('projectName')}
              error={errors.projectName}
              required
              maxLength={100}
            />
            <SelectField
              name="timeline"
              label="EXPECTED PROJECT TIMELINE"
              placeholder="Select timeline"
              options={TIMELINE_OPTIONS}
              value={formData.timeline}
              onChange={handleFieldChange('timeline')}
              error={errors.timeline}
              required
            />
          </div>

          <TextareaField
            name="requiredFeatures"
            label="REQUIRED FEATURES"
            placeholder="List key features you need (e.g. authentication, payment gateway, analytics dashboard)..."
            value={formData.requiredFeatures}
            onChange={handleFieldChange('requiredFeatures')}
            rows={2}
            maxLength={1000}
          />

          <TextareaField
            name="projectDescription"
            label="PROJECT DESCRIPTION"
            placeholder="Describe what you're building, target users, and core requirements..."
            value={formData.projectDescription}
            onChange={handleFieldChange('projectDescription')}
            error={errors.projectDescription}
            required
            rows={3}
          />

          <div className="flex flex-col gap-[7px]">
            <label className="flex cursor-pointer items-start gap-[11px] px-1 py-0.5">
              <input
                type="checkbox"
                name="privacyAgreed"
                className="peer sr-only"
                checked={formData.privacyAgreed}
                onChange={handleFieldChange('privacyAgreed')}
                aria-required="true"
                aria-invalid={errors.privacyAgreed ? 'true' : undefined}
                aria-describedby={errors.privacyAgreed ? 'privacyAgreed-error' : undefined}
              />
              <span
                className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] transition-all duration-150 peer-hover:border-[#006067] peer-focus-visible:ring-2 peer-focus-visible:ring-[#006067] peer-focus-visible:ring-offset-2 peer-checked:border-[#006067] peer-checked:bg-[#006067] ${
                  errors.privacyAgreed
                    ? 'border-red-500 bg-red-50'
                    : 'border-slate-300 bg-slate-50'
                }`}
                aria-hidden="true"
              >
                {formData.privacyAgreed && (
                  <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6L5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="text-[12.5px] leading-[1.55] text-gray-600">
                I agree to Cynbit&apos;s{' '}
                <a
                  href="https://www.cynbit.in/privacy"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#006067] no-underline hover:underline"
                >
                  Privacy Policy
                </a>{' '}
                and consent to being contacted regarding my project inquiry.
              </span>
            </label>
            <FieldError id="privacyAgreed-error" message={errors.privacyAgreed} />
          </div>

          <button
            type="submit"
            className="inline-flex h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border-none bg-[#005b63] text-[11.5px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_14px_28px_-10px_rgba(0,91,99,0.55)] transition-all duration-200 hover:-translate-y-px hover:bg-[#004950] hover:shadow-[0_18px_34px_-10px_rgba(0,91,99,0.65)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-75 sm:h-[52px]"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span
                  className="h-[15px] w-[15px] animate-spin rounded-full border-2 border-white/35 border-t-white"
                  aria-hidden="true"
                />
                SENDING INQUIRY...
              </>
            ) : (
              'SEND INQUIRY'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
