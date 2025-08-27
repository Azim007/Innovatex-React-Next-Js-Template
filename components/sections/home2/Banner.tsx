

import Image from "next/image";
import Link from "next/link";

export default function Banner() {
    return (
        <> 

            <section className="banner-style-two centred">
                <div className="auto-container">
                    <div className="content-box p_relative z_2 reveal-me" id="hero-button-02">
                        <div className="slide-image">
                            <div className="cta-inline-slider">
                                <figure className="image"><Image src="/assets/images/resource/avater-1.png" alt="Banner Image" width={160} height={160} priority /></figure>
                                <figure className="image"><Image src="/assets/images/resource/avater-2.png" alt="Banner Image" width={160} height={160} priority /></figure>
                                <figure className="image"><Image src="/assets/images/resource/avater-3.png" alt="Banner Image" width={160} height={160} priority /></figure>
                            </div>
                        </div>
                        <div className="sub-title">Hi, I am Alex</div>
                        <h2><span>Creating digital</span> <span>products & branding</span> <span>user experiences.</span></h2>
                        <p>I am a Product designer based in Austria, I specialize in UI/UX Design, <br />Responsive Web Design, and Visual Development.</p>
                        <div className="btn-box">
                            <Link href="/contact" className="theme-btn theme-bg">
                                <div className="static-text"><span>Contact Us</span></div>
                                <div className="overlay-text"><span>Contact Us</span></div>
                            </Link>
                            <Link href="/project" className="theme-btn border-btn">
                                <div className="static-text"><span>See All Project</span></div>
                                <div className="overlay-text"><span>See All Project</span></div>
                            </Link>
                        </div>
                    </div>
                </div>
                <ul className="banner-feature">
                    <li className="reveal-me" id="hero-image-1">Figma Expert</li>
                    <li>GSAP Expert</li>
                    <li>Product Designer</li>
                    <li>Web Development</li>
                    <li>Digital Marketing</li>
                    <li>UI/UX Designer</li>
                </ul>
            </section>

        </>
    )
}
