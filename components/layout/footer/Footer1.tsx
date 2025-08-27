
import Image from "next/image";
import Link from "next/link"

export default function Footer1() {
    return (
        <>
        
            <footer className="main-footer">
                <div className="auto-container">
                    <div className="widget-section p_relative pb_60">
                        <div className="row clearfix">
                            <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                                <div className="logo-widget footer-widget">
                                    <figure className="footer-logo mb_20"><Link href="/"><Image src="/assets/images/logo-2.png" alt="Footer Logo Image" width={72} height={72} priority /></Link></figure>
                                    <p>For over a decade, the agency has delivered global business and technology services, transforming brands through customized, results-driven solutions.</p>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-6 col-sm-12 footer-column">
                                <div className="links-widget footer-widget">
                                    <div className="widget-title">
                                        <h4>Navigation</h4>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="links-list clearfix">
                                            <li><Link href="/">Home</Link></li>
                                            <li><Link href="/about">about</Link></li>
                                            <li><Link href="/project">work</Link></li>
                                            <li><Link href="/service">services</Link></li>
                                            <li><Link href="/blog">Blog</Link></li>
                                            <li><Link href="/testimonials">Testimonials</Link></li>
                                            <li><Link href="/contact">Contact</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="links-widget footer-widget ml_40">
                                    <div className="widget-title">
                                        <h4>Portfolio</h4>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="links-list clearfix">
                                            <li><Link href="/project-details">Website</Link></li>
                                            <li><Link href="/project-details">Graphics</Link></li>
                                            <li><Link href="/project-details">Video</Link></li>
                                            <li><Link href="/project-details">3D</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                                <div className="links-widget footer-widget">
                                    <div className="widget-title">
                                        <h4>Social profile</h4>
                                    </div>
                                    <div className="widget-content">
                                        <ul className="links-list clearfix">
                                            <li><Link href="/">instagram</Link></li>
                                            <li><Link href="/">linkedin</Link></li>
                                            <li><Link href="/">behance</Link></li>
                                            <li><Link href="/">twitter</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>  
                    <div className="footer-bottom centred">
                        <p>Copyright {new Date().getFullYear()} @ All Rights Reserved.</p>
                    </div>
                </div>
            </footer>

        </>
    )
}
