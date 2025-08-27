"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/layout/Layout";
import Cta from "../../components/sections/home3/Cta";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact_Page() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");

  // ✅ Typed change handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Typed submit handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("✅ Message sent!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("❌ Failed to send");
      }
    } catch (err) {
      setStatus("⚠️ Error sending message");
    }
  };

  return (
    <div className="boxed_wrapper inner_page">
      <Layout headerStyle={2} footerStyle={2}>
        <main className="main-content">
          {/* Page Header */}
          <section className="page-title p_relative centred pb_60">
            <div className="auto-container">
              <div className="content-box">
                <div className="sub-title">contact</div>
                <h1 className="mt_50">
                  <span>Let&apos;s</span>
                  <br />
                  <span>contact</span>
                </h1>
                <p className="mb_60 mt_90 fs_20 lh_30">
                  Discover how my passion for creativity and data-driven
                  strategies has shaped my career in digital marketing, leading
                  <br />
                  to innovative campaigns that engage audiences and drive
                  measurable results.
                </p>
                <Link href="/contact" className="theme-btn theme-bg">
                  <div className="static-text">
                    <span className="dot"></span>
                    <span>Let&apos;s Contact</span>
                  </div>
                  <div className="overlay-text">
                    <span className="dot"></span>
                    <span>Let&apos;s Contact</span>
                  </div>
                </Link>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <section className="contact-style-two p_relative pb_200">
            <div className="auto-container">
              <div className="row clearfix">
                <div className="col-lg-6 col-md-12 col-sm-12 form-column">
                  <div className="form-inner reveal-me">
                    <form onSubmit={handleSubmit} className="contact-form">
                      <div className="form-group">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border rounded-lg"
                        />
                      </div>

                      <div className="form-group">
                        <input
                          type="email"
                          name="email"
                          placeholder="Your Email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border rounded-lg"
                        />
                      </div>

                      <div className="form-group">
                        <textarea
                          name="message"
                          placeholder="Your Message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          className="w-full p-2 border rounded-lg"
                        />
                      </div>

                      <div className="form-group">
                        <button
                          type="submit"
                          className="theme-btn theme-bg"
                          name="submit-form"
                        >
                          <span className="static-text">
                            <span className="dot"></span>
                            <span>Send Message</span>
                          </span>
                          <span className="overlay-text">
                            <span className="dot"></span>
                            <span>Send Message</span>
                          </span>
                        </button>
                      </div>

                      {status && <p className="text-sm mt-2">{status}</p>}
                    </form>
                  </div>
                </div>

                {/* Contact Image */}
                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                  <div className="image-box reveal-me ml_30">
                    <figure className="image">
                      <Image
                        src="/assets/images/resource/contact-2.jpg"
                        alt="Contact"
                        width={600}
                        height={428}
                        priority
                      />
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Info */}
          <section className="contact-info-section">
            <div className="auto-container">
              <div className="row clearfix">
                <div className="col-lg-4 col-md-6 col-sm-12 info-block">
                  <div className="info-block-one reveal-me">
                    <div className="inner-box">
                      <h3>Contact support</h3>
                      <p>
                        <Image
                          src="/assets/images/icons/icon-20.png"
                          alt="Phone"
                          width={20}
                          height={20}
                        />
                        <Link href="tel:1235550119">(123)555-0119</Link>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 info-block">
                  <div className="info-block-one reveal-me">
                    <div className="inner-box">
                      <h3>Email us</h3>
                      <p>
                        <Image
                          src="/assets/images/icons/icon-21.png"
                          alt="Email"
                          width={20}
                          height={20}
                        />
                        <Link href="mailto:example@gmail.com">
                          example@gmail.com
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4 col-md-6 col-sm-12 info-block">
                  <div className="info-block-one reveal-me">
                    <div className="inner-box">
                      <h3>Address</h3>
                      <p>
                        <Image
                          src="/assets/images/icons/icon-22.png"
                          alt="Location"
                          width={20}
                          height={20}
                        />
                        <span>
                          4517 Washington Ave. Manchester, Kentucky 39495
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Cta />
        </main>
      </Layout>
    </div>
  );
}
