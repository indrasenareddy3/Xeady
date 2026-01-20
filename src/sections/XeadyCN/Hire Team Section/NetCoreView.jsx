import { Stack, Container, Typography } from "@mui/material";

import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import Core2 from 'src/assets/data/Images2/Core2.jpg';
import Core3 from 'src/assets/data/Images2/Core3.jpg';
import  Core1 from 'src/assets/data/Images2/Core1.jpg';
import { _testimonials, _coreByCategories } from "src/_mock";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import WhyRe from "../Retail Components/WhyRe";
import Discuss from "../Engage Components/Discuss";
import WebServices from "../Web Components/WebServices";
import CoreFaqs from "./Mobile View Components/CoreFaqs";
import CoreExp from "./Backend Section Components/CoreExp";
import CoreHero from "./Backend Section Components/CoreHero";
import CoreNetprocess from "./Backend Section Components/CoreNetprocess";

export default function NetCoreView() {

    const CoreServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "ASP.NET Core Application Development",
            role: "Our Skilled.NET Core Developers Can Help You Unlock the Power of ASP.NET Core Application Development. We create safe, scalable, and reliable web applications using state-of-the-art technology to fulfill your specific business requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: ".NET Core Product Engineering",
            role: "Our.NET Core experts focus on product engineering, utilizing.NET Core's capabilities to design creative, scalable solutions that promote company expansion and success. ",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: ".NET Core API Development",
            role: "Our proficient.NET Core developers are adept at creating effective APIs, utilizing the most recent capabilities of.NET Core to construct safe, high-functioning solutions that facilitate smooth communication and integration.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "ASP.NET Core Migration",
            role: "The areas of expertise for our.NET Core developers are easy ASP.NET Core conversion, application transfer, performance optimization, and utilizing the newest capabilities for increased efficiency and scalability. ",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Legacy Application Re-engineering With .NET Core",
            role: "Using the power of.NET Core to modernize, improve functionality, and boost performance for long-term business success, our.NET Core engineers are experts at re-engineering legacy applications.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "ASP.NET Core Enterprise Development",
            role: "Using.NET Core's strength to create reliable, high-performance apps that propel corporate growth, our ASP.NET Core enterprise developers specialize in developing scalable, secure solutions for enterprise needs.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "ASP.NET Cloud Integrations",
            role: "When it comes to ASP.NET cloud integrations, our.NET Core developers are experts at integrating apps with cloud services while maximizing performance, scalability, and dependability for increased functionality and agility. ",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Application Performance Tuning",
            role: "In order to maximize speed, scalability, and efficiency and guarantee optimal performance for flawless user experiences, our.NET Core developers specialize in application performance optimization. They do this by optimizing code, architecture, and infrastructure.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Full Stack .NET Core Development",
            role: "Our full-stack engineers are adept at managing both front-end and back-end responsibilities. They use.NET Core to provide complete, superior solutions that are customized to meet company objectives.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "ASP.NET Core Support & Maintenance",
            role: "With a focus on ASP.NET Core support and maintenance, our.NET Core experts offer prompt updates, troubleshooting, and advancements to guarantee the continued dependability, security, and efficiency of your apps. ",
            ratingNumber: "Learn more",
        },


    ]

    const Netposts = [{
        id: 1,
        title: "Enterprise Solution Enhancement ",
        description: "By employing specialized.NET Core engineers, the business was able to modernize its current applications and take advantage of emerging technologies to increase scalability and performance.",
        coverUrl: Core1,

    },
    {
        id: 2,
        title: "Cross-Platform Mobile App Development",
        description: "The business successfully created cross-platform apps with the same codebase by employing skilled.NET Core developers and taking advantage of.NET Core's adaptability.",
        coverUrl: Core2,

    },
    {
        id: 3,
        title: "E-commerce Platform Expansion",
        description: "The organization was able to design and implement scalable solutions quickly by hiring experienced.NET Core engineers, which ensured that platform growth and feature enhancements went smoothly.",
        coverUrl: Core3,

    },

    ]


    return (

        <>
            <Header />
            <CoreHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our .Net Core Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={CoreServe} />
            <CoreExp categories={_coreByCategories} />
            {/* <Price plans={_pricingMarketing2} /> */}
            <CoreNetprocess />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Team from Us</Typography>
            </Container>
            <WhyRe />
            <Discuss />
            <MarketingFeaturedPosts posts={Netposts} />
            <CoreFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}