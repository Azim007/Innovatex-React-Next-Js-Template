

import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    id: 1,
    title: ["Global trends that inspire bold", "ideas"],
    category: "Innovation",
    readTime: "5 min read",
    image: "/assets/images/news/news-1.jpg",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
    link: "/blog-details",
  },
  {
    id: 2,
    title: ["What&apos;s moving the world & the", "brands within it"],
    category: "Branding",
    readTime: "5 min read",
    image: "/assets/images/news/news-2.jpg",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
    link: "/blog-details",
  },
  {
    id: 3,
    title: ["Insights & Innovation from across", "the globe"],
    category: "Innovation",
    readTime: "5 min read",
    image: "/assets/images/news/news-3.jpg",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
    link: "/blog-details",
  },
];

export default function News() {
  return (
    <section className="news-section p_relative pt_200 pb_170">
      <div className="auto-container">
        <div className="title-inner reveal-me mb_60">
          <div className="sec-title">
            <div className="sub-title">Blog</div>
            <h2><span>Explore world latest news</span></h2>
          </div>
          <div className="btn-box">
            <Link href="/blog" className="theme-btn border-btn">
              <div className="static-text"><span>View all</span></div>
              <div className="overlay-text"><span>View all</span></div>
            </Link>
          </div>
        </div>

        <div className="row clearfix">
          {blogPosts.map((post) => (
            <div key={post.id} className="col-lg-4 col-md-6 col-sm-12 news-block">
              <div className="news-block-one reveal-me">
                <div className="inner-box">
                  <figure className="image-box">
                    <Link href={post.link}>
                      <Image src={post.image} alt="Blog Image" width={410} height={300} priority />
                    </Link>
                  </figure>
                  <div className="lower-content">
                    <ul className="post-info">
                      <li><span className="sub-title">{post.category}</span></li>
                      <li>{post.readTime}</li>
                    </ul>
                    <h3>
                      <Link href={post.link}>
                        {post.title.map((line, i) => (
                          <span key={i}>{line}<br /></span>
                        ))}
                      </Link>
                    </h3>
                    <p>{post.description}</p>
                    <div className="btn-box">
                      <Link href={post.link} className="theme-btn border-btn">
                        <span className="static-text">Read more <img src="assets/images/icons/icon-3.png" alt="" /></span>
                        <span className="overlay-text">Read more <img src="assets/images/icons/icon-26.png" alt="" /></span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
