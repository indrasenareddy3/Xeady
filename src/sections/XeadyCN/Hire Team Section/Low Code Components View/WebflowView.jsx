import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import MarketingServicesHowItWork from "src/sections/_marketing/services/marketing-services-how-it-work";

import WebFaqs from "./WebFaqs";
import FlowHero from "./FlowHero";
import Flowprocess from "./Flowprocess";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";

export default function WebflowView() {
    const WebflowServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Theme Development",
            role: "We offer specialized Custom WebFlow Development Services in Custom Theme Development, offering customized solutions to fulfill specific branding and functional requirements. Enjoy a website with a smooth design and effective code.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "PSD to WebFlow Conversion",
            role: "Use our professional PSD to WebFlow Conversion services to turn your PSD designs into dynamic WebFlow websites. With our pixel-perfect development, you can improve user experience and increase online presence.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "WebFlow Migration",
            role: "For a seamless transition and improved user experience, let our skilled Custom WebFlow Development Services manage WebFlow Migration, which is the process of moving your current website to WebFlow.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Bug Fixing & Responsive Issues",
            role: "Bug fixes and responsive issues are effectively handled by our custom web flow development services, which also take care of layout inconsistencies and guarantee a flawless user experience on all devices and screen sizes.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "WebFlow Website Maintenance",
            role: "We provide continuous support, optimization, and upgrades for a smooth user experience and sustained website success as part of our custom WebFlow development services. This includes WebFlow website maintenance.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Dedicated Webflow Developers",
            role: "Devoted developers that create visually attractive and responsive websites are part of our custom Webflow development services. In order to satisfy your specific company demands, we guarantee smooth operation, an easy-to-use interface, and customized solutions.",
            ratingNumber: "Learn more",
        }


    ]


    return (
        <>
            <Header />
            <FlowHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Custom WebFlow Development Services
                </Typography>

            </Stack><br />
            <WebServices teachers={WebflowServe} />
            <Flowprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Webflow Developers from Us</Typography>
            </Container>
            <WhyRe />
            <Container>
                <Typography variant="h2" style={{ textAlign: "center" }}>
                    Your ideal choice, whether you need just any one talent or a full-cycle development team
                </Typography><br /><br />
            </Container>
            <MarketingServicesHowItWork />
            <main style={{ marginTop: "-13rem" }}>
                <WebFaqs />
            </main>
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}