import React, { useState } from "react";
import "./ContactUs.css";

export default function ContactUs() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.placeholder === "Full Name"
        ? "name"
        : e.target.placeholder === "Your Email"
        ? "email"
        : e.target.placeholder === "Number"
        ? "number"
        : "message"]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const scriptURL =
      "https://script.google.com/macros/s/AKfycbxDYFxhqAKJ-zFhtrN9IRnv9aWp23i1iCsOo-L7KFej8a32URnLFztdVq_fREzSVuQm/exec";

    try {
      const response = await fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.result === "success") {
        alert("Message Sent Successfully!");
        setFormData({
          name: "",
          email: "",
          number: "",
          message: ""
        });
      }
    } catch (error) {
      alert("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <section className="contact-section section-space pt-lg-5 pb-lg-4">
      <div className="container">
        <div className="row contact-row">

          {/* Contact Info (Left) */}
          <div className="col-lg-4 col-md-12 mb-4">
            <div className="info-card shadow-sm">
              <div className="icon-circle">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div className="info-content">
                <p>+91 9418094125</p>
                <p>+91 7018172074</p>
                <p>+91 8580593956</p>
              </div>
            </div>

            <div className="info-card shadow-sm">
              <div className="icon-circle">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div className="info-content">
                <p>mehartours@gmail.com</p>
              </div>
            </div>

            <div className="info-card shadow-sm">
              <div className="icon-circle">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div className="info-content">
                <p>Himachal Pradesh</p>
              </div>
            </div>
          </div>

          {/* Contact Form (Right) */}
          <div className="col-lg-8 col-md-12 mb-4">
            <div className="contact-form-card shadow-sm">
              <h3>Drop Us a Line...</h3>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  placeholder="Number"
                  required
                  value={formData.number}
                  onChange={handleChange}
                />
                <textarea
                  placeholder="Your Message"
                  rows="6"
                  required
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                <button type="submit">Send Message</button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}