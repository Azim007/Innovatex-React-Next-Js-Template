

import Image from "next/image";
import Link from "next/link";

export default function Portfolio() {
    return (
        <> 
            
            <section className="portfolio-section portfolio">
                <div className="auto-container">
                    <div className="sec-title reveal-me">
                        <div className="sub-title"><span>Portfolio</span></div>
                        <h2><span>Our Work Speaks for Itself</span></h2>
                    </div>
                </div>
                <article className="inner-container portfolio-wrapper reveal-me">
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-1.jpg" alt="Portfolio Image" width={803} height={943} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">Case studies with project details and results.</Link></h3>
                                <span>2025</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-2.jpg" alt="Portfolio Image" width={527} height={698} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">Client logos and testimonials.</Link></h3>
                                <span>2024</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-3.jpg" alt="Portfolio Image" width={804} height={943} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">High-converting site for a growing brand.</Link></h3>
                                <span>2023</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-1.jpg" alt="Portfolio Image" width={803} height={943} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">Case studies with project details and results.</Link></h3>
                                <span>2025</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-2.jpg" alt="Portfolio Image" width={527} height={698} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">Client logos and testimonials.</Link></h3>
                                <span>2024</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-3.jpg" alt="Portfolio Image" width={804} height={943} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">High-converting site for a growing brand.</Link></h3>
                                <span>2023</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-1.jpg" alt="Portfolio Image" width={803} height={943} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">Case studies with project details and results.</Link></h3>
                                <span>2025</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-2.jpg" alt="Portfolio Image" width={527} height={698} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">Client logos and testimonials.</Link></h3>
                                <span>2024</span>
                            </div>
                        </div>
                    </div>
                    <div className="portfolio-block-one">
                        <div className="inner-box">
                            <figure className="image-box"><Link href="/project-details"><Image src="/assets/images/portfolio/portfolio-3.jpg" alt="Portfolio Image" width={804} height={943} priority /></Link></figure>
                            <div className="lower-content">
                                <h3><Link href="/project-details">High-converting site for a growing brand.</Link></h3>
                                <span>2023</span>
                            </div>
                        </div>
                    </div>
                </article>
            </section>

        </>
    )
}
