

import Image from "next/image";
export default function Contact() {
    return (
        <> 
            
            <section className="contact-section p_relative pb_200">
                <div className="auto-container">
                    <div className="row clearfix">
                        <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                            <div className="contact-content reveal-me">
                                <h3>Connect with me</h3>
                                <form action="index.html" method="post">
                                    <div className="row clearfix">
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label htmlFor="fname">First name *</label>
                                                <input type="text" name="fname" placeholder="Jhon"/>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label htmlFor="lname">Last name *</label>
                                                <input type="text" name="lname" placeholder="Abraham"/>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label htmlFor="email">Email *</label>
                                                <input type="email" name="email" placeholder="Info@com"/>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label htmlFor="phone">Phone *</label>
                                                <input type="text" name="phone" placeholder="098765432"/>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label htmlFor="message">Your Requirement</label>
                                                <ul className="select-option">
                                                    <li>
                                                        <div className="check-box">
                                                            <input className="check" type="checkbox" id="checkbox1"/>
                                                            <label htmlFor="checkbox1">Website</label>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="check-box">
                                                            <input className="check" type="checkbox" id="checkbox2"/>
                                                            <label htmlFor="checkbox2">Graphics</label>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="check-box">
                                                            <input className="check" type="checkbox" id="checkbox3"/>
                                                            <label htmlFor="checkbox3">Video</label>
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <div className="check-box">
                                                            <input className="check" type="checkbox" id="checkbox4"/>
                                                            <label htmlFor="checkbox4">3D</label>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="form-group">
                                                <label htmlFor="help">How can i help?</label>
                                                <textarea name="message" placeholder="Feel free to online your ideas or needs..."></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                                            <div className="message-btn">
                                                <button type="submit" className="theme-btn border-btn">
                                                    <span className="static-text">Submit</span>
                                                    <span className="overlay-text">Submit</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                            <div className="contact-image reveal-me">
                                <figure className="image"><Image src="/assets/images/resource/contact-1.jpg" alt="Contact Image" width={630} height={628} priority /></figure>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
