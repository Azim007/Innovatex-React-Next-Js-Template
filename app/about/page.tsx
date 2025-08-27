
import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/layout/Layout";
import ScrollText from "../../components/elements/ScrollText";
import CounterUp from "../../components/elements/CounterUp";
import Scroll_Text from "../../components/sections/home1/Scroll_Text";
import Service from "../../components/sections/home1/Service";
import Team from "../../components/sections/home4/Team";
import News from "../../components/sections/home2/News";

export default function About_Page() {
  const facts = [
    { value: 200, suffix: "+", label: "Successful Projects" },
    { value: 8, prefix: "4.", label: "Client Satisfaction Rate" },
    { value: 60, suffix: "+", label: "Industries Served Globally" },
    { value: 10, suffix: "+", label: "Average ROI Achieved" },
  ];

  const partnerLogos = Array(15).fill("/assets/images/clients/partner-1.png");

  const approachPoints = [
    "Work on cutting-edge projects that challenge and inspire you.",
    "Enjoy the benefits of a remote-first, flexible work environment.",
    "Continuous learning opportunities, and growth",
  ];

  return (
    <div className="boxed_wrapper inner_page">
      <Layout headerStyle={2} footerStyle={2}>
        <main className="main-content">
          {/* About Section */}
          <section className="about-style-six about p_relative pb_200">
            <div className="auto-container">
              <div className="inner-container">
                <div className="sec-title centred">
                  <div className="sub-title">About us</div>
                  <h2 className="clearfix">
                    <span className="pull-left">Our</span>
                    <br />
                    <span className="pull-right">Story</span>
                  </h2>
                </div>

                {/* Facts */}
                <div className="fact-box centred pb_40">
                  <div className="row clearfix">
                    {facts.map((fact, idx) => (
                      <div className="col-lg-3 col-md-6 col-sm-12 fact-column" key={idx}>
                        <div className="fact-block-one">
                          <div className="count-outer">
                            {fact.prefix && <span>{fact.prefix}</span>}
                            <span className="odometer"><CounterUp end={fact.value} /></span>
                            {fact.suffix && <span>{fact.suffix}</span>}
                          </div>
                          <p>{fact.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scroll Text */}
                <div className="text-box">
                  <ScrollText>
                    <h2 className="reveal-text">
                      Innovating the future of business with cutting-edge digital solutions
                      <br /><br />
                      At innovatex, we are dedicated to delivering cutting-edge technology solutions that empower businesses to thrive in the digital age. As a leading agency specializing in web development, digital marketing, and design.
                    </h2>
                  </ScrollText>
                </div>
              </div>
            </div>
          </section>

          <Scroll_Text />

          {/* Approach Section */}
          <section className="approach-section p_relative pt_200 pb_200">
            <div className="auto-container">
              <div className="row clearfix">
                <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                  <div className="content-box reveal-me">
                    <div className="sec-title">
                      <div className="sub-title">Our Approach</div>
                      <h2><span>Why Work with Us</span></h2>
                    </div>

                    <ul className="list-item clearfix">
                      {approachPoints.map((point, idx) => (
                        <li key={idx}><i className="fal fa-check"></i><span>{point}</span></li>
                      ))}
                    </ul>

                    {/* Partner Logos */}
                    <div className="partner-box mt_95">
                      <div className="shadow-box"></div>
                      <div className="marquee-container">
                        <div className="partner-inner marquee-slider">
                          {partnerLogos.map((logo, idx) => (
                            <figure className="partner-logo" key={idx}>
                              <Link href="/about">
                                <Image src={logo} alt={`Partner ${idx + 1}`} width={136} height={24} priority />
                              </Link>
                            </figure>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                  <div className="image-box reveal-me ml_30">
                    <figure className="image">
                      <Image src="/assets/images/resource/approach-1.jpg" alt="Our Approach" width={600} height={524} priority />
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Service />
          <Team />
          <News />

          {/* CTA Section */}
          <section className="cta-section p_relative centred pb_200">
            <div className="auto-container">
              <div className="content-box reveal-me">
                <h2>Let&apos;s Work Together</h2>
                <Link href="/contact" className="theme-btn theme-bg">
                  <div className="static-text"><span className="dot"></span><span>Let&apos;s Contact</span></div>
                  <div className="overlay-text"><span className="dot"></span><span>Let&apos;s Contact</span></div>
                </Link>
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </div>
  );
}
