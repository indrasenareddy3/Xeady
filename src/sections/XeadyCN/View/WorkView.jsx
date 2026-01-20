import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Top1 from "../WorkWith Components/Top1";
import Discuss from "../Engage Components/Discuss";
import KeyTraits from "../WorkWith Components/KeyTraits";
import HeadSection from "../WorkWith Components/HeadSection";

export default function WorkView() {
    return (
        <>
            <Header />
            <br /><br /><br />
            <HeadSection />
            <Top1 />
            <Discuss />
            <KeyTraits />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}