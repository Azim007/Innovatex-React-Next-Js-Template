
import Layout from "../../components/layout/Layout";
import Scroll_Text from "../../components/sections/home1/Scroll_Text";
import About from "../../components/sections/home2/About";
import Banner from "../../components/sections/home2/Banner";
import Cta from "../../components/sections/home2/Cta";
import News from "../../components/sections/home2/News";
import Portfolio from "../../components/sections/home2/Portfolio";
import Services from "../../components/sections/home2/Services";
import Team from "../../components/sections/home2/Team";
import Testimonial from "../../components/sections/home2/Testimonial";
export default function Home() {

    return (
        <div className="boxed_wrapper">
            <Layout headerStyle={1} footerStyle={1}>
                <main className="main-content">
                    <Banner/>
                    <Scroll_Text/>
                    <Portfolio/>
                    <Services/>
                    <About/>
                    <Team/>
                    <Testimonial/>
                    <News/>
                    <Cta/>
                </main>
            </Layout>
        </div>
    )
}