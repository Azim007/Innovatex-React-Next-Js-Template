

import Link from "next/link";
import ScrollText from "../../../components/elements/ScrollText";

export default function About() {
    return (
        <> 
            
            <section className="about-section about">
                <div className="auto-container">
                    <div className="content-box reveal-me">
                        <ScrollText>
                        <h2 className="reveal-text">Design agencies have lost their way. <br />
                            <br />
                            Design used to be clear and collaborative—trusted teams, transparent pricing, and shared vision.</h2>
                        </ScrollText>
                        <div className="author-box">
                            <div className="author-info">
                                <span className="designation">Current Location</span>
                                <h2>San Francisco</h2>
                            </div>
                            <div className="btn-box">
                                <Link href="/" className="theme-btn border-btn">
                                    <div className="static-text"><span>Read More</span><i className="icon-1"></i></div>
                                    <div className="overlay-text"><span>Read More</span><i className="icon-1"></i></div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
