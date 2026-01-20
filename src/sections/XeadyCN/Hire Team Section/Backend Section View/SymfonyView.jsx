import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import SymFaqs from "./SymFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import SymHero from "../Backend Section Components/SymHero";
import SyProcess from "../Backend Section Components/SyProcess";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";

export default function SymfonyView() {

    const SyServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Symfony Consulting & Strategy",
            role: "Our consulting and planning services can help you realize Symfony's full potential. Our customized solutions may help you take your Symfony projects to new heights, from architecture design to performance optimization.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Symfony Application Integration",
            role: "Improve your ecosystem by integrating Symfony applications with ease. Our professionals make sure that Symfony solutions integrate seamlessly with your current infrastructure, increasing productivity and opening up new business opportunities.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Symfony Cloud Application Development",
            role: "Discover Symfony's cloud-based power. Our experts use Symfony to create high-performance, secure, and scalable cloud apps, keeping your company competitive and flexible.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Custom Symfony Application Development",
            role: "With the help of bespoke Symfony application development, realize your concept. Our skilled developers design specialized solutions that precisely meet your particular needs, producing strong, effective, and user-focused applications.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Symfony Application Modernization & Migration",
            role: "Using our modernization and migration services, you can easily update your Symfony apps. We guarantee a seamless transition from antiquated systems to state-of-the-art platforms, all the while improving user experience, scalability, and performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Symfony Application Customization & Enhancement",
            role: "Upgrade your Symfony apps with unique customizations and improvements. Our professionals customize solutions to match your unique requirements, improving performance, usability, and functionality for maximum user happiness and commercial success.",
            ratingNumber: "Learn more",
        },


    ]

    const Cards = [
        {
            id: 1,
            icon: "https://cdn.iconscout.com/icon/premium/png-512-thumb/laravel-2749296-2284686.png?f=webp&w=256",
            name: "Laravel",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-code-igniter-3628106-3030926.png?f=webp&w=256",
            name: "Code Igniter",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=25037&format=png",
            name: "YII Framework",

        },
        {
            id: 4,
            icon: "https://img.icons8.com/?size=48&id=78295&format=png",
            name: "Symfony",

        }




    ]




    return (

        <>
            <Header />
            <SymHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Hire Symfony Developers for Custom Solutions
                </Typography>

            </Stack><br />
            <WebServices teachers={SyServe} /><br /><br />
            <Typography variant="h2" sx={{ textAlign: "center" }}>
                We Work With Several PHP Frameworks
            </Typography>
            <CategoryHotNew categories={Cards} />
            <SyProcess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center", marginTop: "4rem" }}>Why Hire Dedicated Symfony Developers from Us</Typography>
            </Container>
            <WhyRe />
            <SymFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}