"use client";

import { FormEvent, useEffect, useState } from "react";

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const artwork = new URLSearchParams(window.location.search).get("enquiry");
    if (artwork) setMessage(`I would like to enquire about ${artwork}.`);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <p>Custom furniture enquiry</p>
        <span>All fields marked * are required</span>
      </div>
      <div className="form-grid">
        <label>
          Customer name *
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label>
          Phone number *
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Furniture category *
          <select name="category" required defaultValue="">
            <option value="" disabled>Select a category</option>
            <option>Living Room</option>
            <option>Bedroom</option>
            <option>Dining Room</option>
            <option>Home &amp; Office</option>
            <option>Traditional &amp; Decorative</option>
            <option>Custom Creation</option>
            <option>Wooden Artwork</option>
          </select>
        </label>
        <label className="form-wide">
          Customization requirements
          <textarea
            name="requirements"
            rows={3}
            placeholder="Dimensions, wood finish, design references or your idea"
          />
        </label>
        <label className="form-wide">
          Message
          <textarea
            name="message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
      </div>
      <button type="submit" className="button button-light form-submit">
        Submit Enquiry
      </button>
      {submitted ? (
        <p className="form-status" role="status">
          Thank you. The form is ready for backend API integration.
        </p>
      ) : (
        <p className="form-status">
          Integration point: connect this form to your enquiry API before launch.
        </p>
      )}
    </form>
  );
}
