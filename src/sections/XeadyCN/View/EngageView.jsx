import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import EcommerceLandingFeaturedBrands from "src/sections/_ecommerce/landing/ecommerce-landing-featured-brands";

import Discuss from "../Engage Components/Discuss";
import EngHero2 from "../Engage Components/EngHero2";

export default function EngageView() {
    return (
        <>
            <Header />
            <EngHero2 />
            <EcommerceLandingFeaturedBrands />
            <Discuss />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}