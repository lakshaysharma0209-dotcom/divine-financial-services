import { useEffect, useState } from 'react';
import { inquiriesApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import {
  CONSULTATION_MODES,
  EMPLOYMENT_TYPES,
  INQUIRY_LOAN_OPTIONS,
} from '../../data/loanServices';
import MaterialIcon from '../common/MaterialIcon';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  loanType: '',
  amount: '',
  employmentType: '',
  city: '',
  contactPreference: 'Phone Call',
  message: '',
};

export default function LoanInquirySection({ presetSelection }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
        mobile: prev.mobile || user.phone || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (presetSelection?.tick > 0 && (presetSelection.loanType || presetSelection.amount)) {
      setFormData((prev) => ({
        ...prev,
        ...(presetSelection.loanType ? { loanType: presetSelection.loanType } : {}),
        ...(presetSelection.amount ? { amount: String(presetSelection.amount) } : {}),
      }));
      setErrors((prev) => ({
        ...prev,
        ...(presetSelection.loanType ? { loanType: false } : {}),
        ...(presetSelection.amount ? { amount: false } : {}),
      }));
    }
  }, [presetSelection]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const digitsOnly = formData.mobile.replace(/\D/g, '');
    const nextErrors = {
      fullName: formData.fullName.trim().length < 2,
      mobile: digitsOnly.length < 10,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()),
      loanType: formData.loanType.trim() === '',
      amount: Number(formData.amount) < 10000,
      employmentType: formData.employmentType.trim() === '',
      city: formData.city.trim().length < 2,
    };

    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setSuccessMessage('');
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    setSuccessMessage('');

    try {
      const res = await inquiriesApi.create({
        ...formData,
        amount: Number(formData.amount),
      });
      setSuccessMessage(res.message);
      setFormData({
        ...INITIAL_FORM,
        fullName: user?.name || '',
        email: user?.email || '',
        mobile: user?.phone || '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit loan inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="loan-inquiry" className="py-section-md lg:py-section-lg bg-light-surface-container-low">
      <div className="max-w-5xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden">
          <div className="p-gutter-lg sm:p-gutter-xl bg-gradient-to-r from-navy to-royal-blue text-light-on-primary flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-gold uppercase tracking-wider">
                Fast Advisory Response
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                Loan &amp; Financial Inquiry Form
              </h2>
              <p className="font-body text-body-sm text-light-on-primary-container">
                Complete the fields below and our financial consultancy team will reach out with
                tailored options.
              </p>
            </div>
            <div className="w-12 h-12 rounded bg-light-primary-container border border-gold/40 flex items-center justify-center shrink-0">
              <MaterialIcon name="description" className="text-gold text-[26px]" />
            </div>
          </div>

          <form
            id="loan-inquiry-form"
            noValidate
            onSubmit={handleSubmit}
            className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            {successMessage && (
              <div
                id="loan-form-success"
                role="status"
                aria-live="polite"
                className="p-gutter-md rounded-md bg-success-container text-on-success-container border border-success/30 flex items-start gap-gutter-md"
              >
                <MaterialIcon name="check_circle" filled className="text-success text-[24px] shrink-0" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-md">
                    Loan Inquiry Submitted Successfully
                  </h3>
                  <p id="loan-form-success-text" className="font-body text-body-sm">
                    {successMessage}
                  </p>
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-gutter-md rounded-md bg-light-error-container text-light-on-error-container border border-light-error/30 flex items-start gap-gutter-md"
              >
                <MaterialIcon name="error" className="text-light-error text-[22px] shrink-0" />
                <p className="font-body text-body-sm">{submitError}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Full Name *</span>
                <input
                  id="inq-name"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={errors.fullName ? 'true' : undefined}
                  placeholder="Enter your full name"
                  className={`w-full px-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                    errors.fullName ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                />
                {errors.fullName && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please enter your full name.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Mobile Number *</span>
                <div className="relative flex items-center">
                  <span
                    className="absolute left-3 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  >
                    <MaterialIcon name="call" className="text-[20px]" />
                  </span>
                  <input
                    id="inq-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    aria-invalid={errors.mobile ? 'true' : undefined}
                    placeholder="+91 98765 43210"
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                      errors.mobile ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                </div>
                {errors.mobile && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please enter a valid 10-digit mobile number.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Email Address *</span>
                <div className="relative flex items-center">
                  <span
                    className="absolute left-3 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  >
                    <MaterialIcon name="mail" className="text-[20px]" />
                  </span>
                  <input
                    id="inq-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={errors.email ? 'true' : undefined}
                    placeholder="you@domain.com"
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                      errors.email ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                </div>
                {errors.email && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please enter a valid email address.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Loan Type *</span>
                <select
                  id="inq-loan-type"
                  name="loanType"
                  required
                  value={formData.loanType}
                  onChange={handleChange}
                  aria-invalid={errors.loanType ? 'true' : undefined}
                  className={`w-full px-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                    errors.loanType ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                >
                  <option value="">Select a loan or service</option>
                  {INQUIRY_LOAN_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.loanType && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please choose a loan type.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Required Loan Amount *</span>
                <div className="relative flex items-center">
                  <span
                    className="absolute left-3 text-light-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  >
                    <MaterialIcon name="currency_rupee" className="text-[20px]" />
                  </span>
                  <input
                    id="inq-amount"
                    name="amount"
                    type="number"
                    min="10000"
                    step="1000"
                    inputMode="numeric"
                    required
                    value={formData.amount}
                    onChange={handleChange}
                    aria-invalid={errors.amount ? 'true' : undefined}
                    placeholder="e.g. 500000"
                    className={`w-full pl-10 pr-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                      errors.amount ? 'border-light-error' : 'border-light-outline-variant'
                    }`}
                  />
                </div>
                {errors.amount && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please enter a required amount of at least 10,000.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Employment Type *</span>
                <select
                  id="inq-employment"
                  name="employmentType"
                  required
                  value={formData.employmentType}
                  onChange={handleChange}
                  aria-invalid={errors.employmentType ? 'true' : undefined}
                  className={`w-full px-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                    errors.employmentType ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                >
                  <option value="">Select employment type</option>
                  {EMPLOYMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.employmentType && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please select your employment type.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">City *</span>
                <input
                  id="inq-city"
                  name="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  aria-invalid={errors.city ? 'true' : undefined}
                  placeholder="Enter your city"
                  className={`w-full px-3.5 py-2.5 rounded border bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change ${
                    errors.city ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                />
                {errors.city && (
                  <span role="alert" className="font-body text-body-sm text-light-error">
                    Please enter your city.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-navy">Preferred Consultation</span>
                <select
                  id="inq-contact-pref"
                  name="contactPreference"
                  value={formData.contactPreference}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change"
                >
                  {CONSULTATION_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs w-full md:col-span-2">
                <span className="font-label text-label-md text-navy">Additional Message</span>
                <textarea
                  id="inq-message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share any preferred tenure, property details, or consultation timing..."
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-outline focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors duration-state-change"
                />
              </label>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-surface-variant">
              <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-gutter-xs">
                <MaterialIcon name="lock" className="text-royal-blue text-[18px]" />
                <span>Your inquiry details are kept strictly confidential.</span>
              </p>
              <button
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm hover:bg-royal-blue disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span>{submitting ? 'Submitting...' : 'Submit Loan Inquiry'}</span>
                <MaterialIcon name="send" className="text-[18px]" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
