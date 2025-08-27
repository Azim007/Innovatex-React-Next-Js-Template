

import Link from "next/link";

export default function Cta() {
    return (
        <>


            <section className="cta-section p_relative centred pt_100 pb_200">
                <div className="auto-container">
                    <div className="content-box reveal-me">
                        <h2>Let&apos;s Work Together</h2>
                        <Link href="/contact">Send Me A Message</Link>
                    </div>
                </div>
            </section>

        </>
    )
}
