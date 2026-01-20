import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import OurKey from "../API Components/OurKey";
import APIHero from "../API Components/APIHero";
import APITypes from "../API Components/APITypes";
import Discuss from "../Engage Components/Discuss";
import APIprocess from "../API Components/APIprocess";
import WebServices from "../Web Components/WebServices";

export default function APIView() {
    const APServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: " Custom API Development",
            role: "Boost your company's performance with customized API solutions made to fit your particular requirements. Our skilled staff creates scalable and reliable APIs that allow for improved functionality, effective data exchange, and seamless interaction between your systems and applications.,",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://img.icons8.com/?size=50&id=21888&format=png",
            name: "Third-party API Integrations",
            role: "By seamlessly integrating third-party APIs, you may improve your applications and streamline your workflows. Our proficiency in API integration guarantees seamless interaction between your systems and outside services, opening up new possibilities and increasing operational efficiency.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "API Consulting",
            role: "Our knowledgeable consulting services can help you through the challenges of API development and integration. We offer customized advice and best practices to support you in driving innovation, optimizing your API initiatives, and successfully achieving your business goals—from strategy to implementation.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "API Testing Automation",
            role: "You can use our automated testing tools to make sure your APIs are dependable and effective. To enable thorough coverage, quicker feedback loops, and enhanced quality assurance for your API-driven apps, we use state-of-the-art technologies and procedures to automate testing operations.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Cloud and Intranet API Integration",
            role: "Utilize our skilled API integration services to quickly and easily link your intranet systems and cloud-based apps. Ensuring smooth connection between your intranet and cloud environments for increased productivity and collaboration, we automate workflows and streamline data sharing.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Custom API Implementations",
            role: "With the help of our specialized implementation services, take advantage of the potential of customized API solutions. In order to facilitate effective data interchange, seamless integration, and increased functionality across your applications and platforms, we precisely design and implement APIs to meet your business needs.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "API Support & Maintenance",
            role: "Our specialized support and maintenance services will guarantee the ongoing dependability and functionality of your APIs. To maintain the seamless operation of your APIs and give the best possible user experiences, our knowledgeable team offers proactive monitoring, troubleshooting, and upgrades.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "API-as-a- Service (APIaaS)s",
            role: "Use our API-as-a-Service solutions to grow your company. Our extensive array of APIs is customized to meet your requirements and offers scalability, dependability, and smooth integration. Let us take care of your APIs' security, upkeep, and infrastructure so you can concentrate on your creative endeavors and digital projects.",
            ratingNumber: "Learn more",
        },

    ]

    return (
        <>
            <Header />
            <APIHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: 'center', marginTop: "4rem" }}>
                Our End-to-End API Development Services
            </Typography><br />
            <WebServices teachers={APServe} />
            <APIprocess />
            <OurKey />
            <Discuss />
            <APITypes />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}