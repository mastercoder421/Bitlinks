'use client';

import { useRef, useState } from "react";

const INITIAL_VALUES = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field, value) {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Please enter your name.";
    return "";
  }
  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Enter an email address in the format you@example.com.";
    }
    return "";
  }
  if (field === "message") {
    if (!trimmed) return "Please enter a message.";
    if (trimmed.length < 10) {
      return "Please write at least 10 characters so we can help you.";
    }
    return "";
  }
  return "";
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (submitted) setSubmitted(false);

    // Clear an active error as soon as the field becomes valid.
    if (errors[field] && !validateField(field, nextValue)) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleBlur = (field) => () => {
    if (!values[field].trim() && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstInvalidField = ["name", "email", "message"].find(
      (field) => nextErrors[field]
    );

    if (firstInvalidField) {
      setSubmitted(false);
      const refs = { name: nameRef, email: emailRef, message: messageRef };
      refs[firstInvalidField].current?.focus();
      return;
    }

    setSubmitted(true);
    setValues(INITIAL_VALUES);
    setErrors({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="bg-purple-100 rounded-lg p-6 md:p-8 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-1">
        <h2 id="contact-form-heading" className="font-bold text-xl text-gray-900">
          Send us a message
        </h2>
        <p className="text-sm text-gray-700">
          Fields marked with <span aria-hidden="true">*</span>
          <span className="sr-only">an asterisk</span> are required.
        </p>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-sm font-bold text-gray-900">
          Full name <span aria-hidden="true" className="text-purple-700">*</span>
        </label>
        <input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          required
          value={values.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`bg-white rounded-sm px-3 py-2 text-base text-gray-900 border min-h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 ${
            errors.name ? "border-red-700 bg-red-50" : "border-purple-300"
          }`}
          placeholder="Enter your name"
        />
        {errors.name && (
          <p id="contact-name-error" className="text-sm text-red-700 font-medium">
            <span role="img" aria-label="Error">⚠️</span> {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-bold text-gray-900">
          Email address <span aria-hidden="true" className="text-purple-700">*</span>
        </label>
        <span id="contact-email-hint" className="text-xs text-gray-700">
          Format: you@example.com
        </span>
        <input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          required
          value={values.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={
            errors.email
              ? "contact-email-hint contact-email-error"
              : "contact-email-hint"
          }
          className={`bg-white rounded-sm px-3 py-2 text-base text-gray-900 border min-h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 ${
            errors.email ? "border-red-700 bg-red-50" : "border-purple-300"
          }`}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p id="contact-email-error" className="text-sm text-red-700 font-medium">
            <span role="img" aria-label="Error">⚠️</span> {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-subject" className="text-sm font-bold text-gray-900">
          Subject <span className="text-xs font-normal text-gray-600">(optional)</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          enterKeyHint="next"
          value={values.subject}
          onChange={handleChange("subject")}
          className="bg-white rounded-sm px-3 py-2 text-base text-gray-900 border border-purple-300 min-h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700"
          placeholder="Feedback, bug report, or question"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-bold text-gray-900">
          Message <span aria-hidden="true" className="text-purple-700">*</span>
        </label>
        <span id="contact-message-hint" className="text-xs text-gray-700">
          Minimum 10 characters.
        </span>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={4}
          minLength={10}
          required
          value={values.message}
          onChange={handleChange("message")}
          onBlur={handleBlur("message")}
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          className={`bg-white rounded-sm px-3 py-2 text-base text-gray-900 border resize-y focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 ${
            errors.message ? "border-red-700 bg-red-50" : "border-purple-300"
          }`}
          placeholder="Write your message here..."
        />
        {errors.message && (
          <p id="contact-message-error" className="text-sm text-red-700 font-medium">
            <span role="img" aria-label="Error">⚠️</span> {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="cursor-pointer bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-lg py-2.5 px-4 min-h-12 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-800"
      >
        Send Message
      </button>

      <p className="text-xs text-gray-600 text-center">
        Note: This contact form is currently client-side only and does not send emails yet.
      </p>

      <div role="status" aria-live="polite">
        {submitted && (
          <p className="bg-white border border-purple-400 text-purple-900 rounded-lg px-4 py-3 text-sm font-medium text-center">
            Thanks for reaching out! Your message passed validation and has been recorded locally for this preview.
          </p>
        )}
      </div>
    </form>
  );
}
