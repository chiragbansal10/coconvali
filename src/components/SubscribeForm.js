import React from "react";
import "./SubscribeForm.css";

const SubscribeForm = () => {
  return (
    <div className="subscribe-container">
      <form className="subscribe-form">
        <label htmlFor="email" className="email-label">
          <span className="email-icon">📧</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Email Address"
          required
          className="email-input"
        />
        <button type="submit" className="subscribe-button">
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default SubscribeForm;
