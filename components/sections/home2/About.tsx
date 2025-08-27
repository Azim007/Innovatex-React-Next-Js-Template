

import Image from "next/image";
import CounterUp from "../../../components/elements/CounterUp";

const stats = [
  { end: 10, label: "Years of experience", suffix: "+" },
  { end: 60, label: "Happy Clients", suffix: "+" },
  { end: 90, label: "Successful Projects", suffix: "+" },
  { end: 100, label: "Passion", suffix: "%" },
];

export default function About() {
  return (
    <section className="about-style-two p_relative">
      <div className="auto-container">
        <div className="row align-items-center">
          
          {/* Left Content */}
          <div className="col-lg-6 col-md-12 content-box">
            <div className="about-content-two reveal-me">
              <div className="sec-title">
                <h2>The studio behind the magic</h2>
              </div>
              <div className="text-box mb_30">
                <p>
                  At our core, we&apos;re the creative engine quietly crafting the stories,
                  designs, and digital experiences that bring brands to life. From concept
                  to execution, every detail is shaped with purpose and passion. Behind the
                  scenes, our multidisciplinary team blends strategy, design, and technology
                  to turn ideas into immersive, memorable realities. We are not just making
                  things look good — we are building the magic that connects people to brands
                  in meaningful ways.
                </p>
              </div>

              {/* Counters */}
              <div className="fact-box">
                <div className="row clearfix">
                  {stats.map(({ end, label, suffix }, i) => (
                    <div key={i} className="col-lg-6 col-md-6 col-sm-12 fact-column">
                      <div className="fact-block-one">
                        <div className="count-outer">
                          <span className="odometer"><CounterUp end={end} /></span>
                          <span>{suffix}</span>
                        </div>
                        <p>{label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Images */}
          <div className="col-lg-6 col-md-12 image-box">
            <div className="about-image-two ml_30 reveal-me">
              <div className="row clearfix">
                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                  <figure className="image image-1 mb_20">
                    <Image
                      src="/assets/images/resource/about-1.jpg"
                      alt="Creative studio workspace"
                      width={290}
                      height={310}
                      sizes="(max-width: 768px) 100vw, 290px"
                      priority
                    />
                  </figure>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                  <figure className="image image-2 mb_20">
                    <Image
                      src="/assets/images/resource/about-2.jpg"
                      alt="Team working on design project"
                      width={290}
                      height={310}
                      sizes="(max-width: 768px) 100vw, 290px"
                    />
                  </figure>
                </div>
                <div className="col-lg-12 col-md-12 col-sm-12 single-column">
                  <figure className="image image-3">
                    <Image
                      src="/assets/images/resource/about-3.jpg"
                      alt="Collaborative workspace with technology"
                      width={600}
                      height={310}
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
