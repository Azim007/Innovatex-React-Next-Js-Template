"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Services() {
    const [activeIndex, setActiveIndex] = useState(1);
    return (
        <>


            <section className="service-style-two p_relative pb_200">
                <div className="auto-container">
                    <div className="sec-title reveal-me">
                        <div className="sub-title">Services</div>
                        <h2><span>Tailored digital solutions</span> <br /><span>for your success</span></h2>
                    </div>
                    <div className="content-box reveal-me">
                        <ul className="service-list clearfix">
                            <li className={`moving-item ${activeIndex === 1 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(1)}>
                                <Link href="/service-details">
                                    <span>Web design</span>
                                    <figure className="image"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={301} height={201} priority /></figure>
                                </Link>
                            </li>
                            <li className={`moving-item ${activeIndex === 2 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(2)}>
                                <Link href="/service-details">
                                    <span>Branding & Identity</span>
                                    <figure className="image"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={301} height={201} priority /></figure>
                                </Link>
                            </li>
                            <li className={`moving-item ${activeIndex === 3 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(3)}>
                                <Link href="/service-details">
                                    <span>Development</span>
                                    <figure className="image"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={301} height={201} priority /></figure>
                                </Link>
                            </li>
                            <li className={`moving-item ${activeIndex === 4 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(4)}>
                                <Link href="/service-details">
                                    <span>Digital marketing</span>
                                    <figure className="image"><Image src="/assets/images/service/service-2.jpg" alt="Image" width={301} height={201} priority /></figure>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

        </>
    )
}
