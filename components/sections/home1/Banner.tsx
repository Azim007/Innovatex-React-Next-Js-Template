

import Image from "next/image";
import Link from "next/link";

export default function Banner() {
    return (
        <> 

            <section className="banner-section centred">
                <div className="auto-container">
                    <div className="content-box">
                        <div className="sub-title"><span>Available now</span></div>
                        <h2>Transforming Ideas <span className="dot"></span>into Digital <span className="dot"></span>Excellence</h2>
                        <p>We craft innovative digital solutions to elevate your brand.</p>
                        <div className="btn-box">
                            <Link href="/" className="theme-btn theme-bg">
                                <div className="static-text"><i className="icon-1"></i><span>Get a free quote</span></div>
                                <div className="overlay-text"><i className="icon-1"></i><span>Get a free quote</span></div>
                            </Link>
                            <Link href="/" className="theme-btn banner-btn">
                                <div className="static-text"><Image src="/assets/images/icons/avatar-1.png" alt="Image" width={36} height={36} priority /><span>Book an intro call</span></div>
                                <div className="overlay-text"><Image src="/assets/images/icons/avatar-1.png" alt="Image" width={36} height={36} priority /><span>Book an intro call</span></div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
