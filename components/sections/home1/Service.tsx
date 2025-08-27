"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    id: 1,
    title: "Web Design",
    image: "/assets/images/service/service-1.jpg",
    link: "/service-details",
  },
  {
    id: 2,
    title: "Branding & Identity",
    image: "/assets/images/service/service-4.jpg",
    link: "/service-details-2",
  },
  {
    id: 3,
    title: "Development",
    image: "/assets/images/service/service-5.jpg",
    link: "/service-details-3",
  },
  {
    id: 4,
    title: "Digital Marketing",
    image: "/assets/images/service/service-6.jpg",
    link: "/service-details-4",
  },
  {
    id: 5,
    title: "E-commerce Solutions",
    image: "/assets/images/service/service-7.jpg",
    link: "/service-details-5",
  },
];

export default function Service() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="service-section">
      <div className="auto-container">
        <div className="sec-title reveal-me">
          <div className="sub-title"><span>Services</span></div>
          <h2>
            <span>Tailored digital solutions</span> <br />
            <span>for your success</span>
          </h2>
        </div>

        <div className="tabs-box">
          <div className="row clearfix">
            
            {/* Left Column (Tabs) */}
            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
              <div className="content-box reveal-me">
                <ul className="service-list mb_110 tab-btns tab-buttons clearfix">
                  {services.map((service, index) => (
                    <li
                      key={service.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveIndex(index)}
                      onKeyDown={(e) => e.key === "Enter" && setActiveIndex(index)}
                      className={activeIndex === index ? "tab-btn active-btn" : "tab-btn"}
                    >
                      {service.title}
                    </li>
                  ))}
                </ul>

                <div className="btn-box">
                  <Link href="/services" className="theme-btn border-btn">
                    <div className="static-text">
                      <span>View all Services</span>
                      <i className="icon-1"></i>
                    </div>
                    <div className="overlay-text">
                      <span>View all Services</span>
                      <i className="icon-1"></i>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column (Content) */}
            <div className="col-lg-6 col-md-12 col-sm-12 image-column">
              <div className="tabs-content">
                {services.map((service, index) => (
                  <div
                    key={service.id}
                    className={activeIndex === index ? "tab active-tab" : "tab"}
                  >
                    {activeIndex === index && (
                      <div className="image-box reveal-me">
                        <figure className="image">
                          <Link href={service.link}>
                            <Image
                              src={service.image}
                              alt={service.title}
                              width={630}
                              height={525}
                              priority={index === 0} // only first one priority
                            />
                          </Link>
                        </figure>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
