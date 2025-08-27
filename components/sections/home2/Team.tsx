"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Team() {
    const [activeIndex, setActiveIndex] = useState(2);
    return (
        <>


            <section className="team-section p_relative pt_180">
                <div className="auto-container">
                    <div className="sec-title reveal-me">
                        <div className="sub-title">Team</div>
                        <h2>Our team</h2>
                    </div>
                    <div className="inner-container reveal-me">
                        <div className={`team-block-one ${activeIndex === 1 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(1)}>
                            <figure className="image-box"><Link href="/team-details"><Image src="/assets/images/team/team-1.jpg" alt="Team Image" width={390} height={550} priority /></Link></figure>
                            <div className="text-box">
                                <h3><Link href="/team-details">Edwards</Link></h3>
                                <span className="designation">Staff</span>
                            </div>
                        </div>
                        <div className={`team-block-one ${activeIndex === 2 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(2)}>
                            <figure className="image-box"><Link href="/team-details"><Image src="/assets/images/team/team-2.jpg" alt="Team Image" width={390} height={550} priority /></Link></figure>
                            <div className="text-box">
                                <h3><Link href="/team-details">Ronald Richards</Link></h3>
                                <span className="designation">CEO & Founder</span>
                            </div>
                        </div>
                        <div className={`team-block-one ${activeIndex === 3 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(3)}>
                            <figure className="image-box"><Link href="/team-details"><Image src="/assets/images/team/team-3.jpg" alt="Team Image" width={390} height={550} priority /></Link></figure>
                            <div className="text-box">
                                <h3><Link href="/team-details">Savannah</Link></h3>
                                <span className="designation">Staff</span>
                            </div>
                        </div>
                        <div className={`team-block-one ${activeIndex === 4 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(4)}>
                            <figure className="image-box"><Link href="/team-details"><Image src="/assets/images/team/team-4.jpg" alt="Team Image" width={390} height={550} priority /></Link></figure>
                            <div className="text-box">
                                <h3><Link href="/team-details">Cody Fisher</Link></h3>
                                <span className="designation">Staff</span>
                            </div>
                        </div>
                        <div className={`team-block-one ${activeIndex === 5 ? "active" : ""}`} onMouseEnter={() => setActiveIndex(5)}>
                            <figure className="image-box"><Link href="/team-details"><Image src="/assets/images/team/team-5.jpg" alt="Team Image" width={390} height={550} priority /></Link></figure>
                            <div className="text-box">
                                <h3><Link href="/team-details">Wade Warren</Link></h3>
                                <span className="designation">Staff</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
