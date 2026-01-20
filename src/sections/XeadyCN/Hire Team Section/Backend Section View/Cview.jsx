import { Stack, Container, Typography } from "@mui/material";

import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import Co1 from 'src/assets/data/Images2/Co1.jpg';
import Co2 from 'src/assets/data/Images2/Co2.jpg';
import Co3 from 'src/assets/data/Images2/Co3.jpg';
import { _testimonials, _NetpricingMarketing } from "src/_mock";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Cfaqs from "./Cfaqs";
import WhyRe from "../../Retail Components/WhyRe";
import Discuss from "../../Engage Components/Discuss";
import CHero from "../Backend Section Components/CHero";
import NetExp from "../Backend Section Components/NetExp";
import WebServices from "../../Web Components/WebServices";
import Cprocess from "../Backend Section Components/Cprocess";

export default function Cview() {

    const CServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "C# Web Development",
            role: "Our C# programmers are experts in creating web applications. They take advantage of the powerful features of the language to create scalable, secure, and fast web apps that guarantee a flawless user experience and effective backend processes.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "C# Windows Development",
            role: "Using the flexibility of the C# programming language, our Windows development experts craft customized desktop apps that are easy to use and integrate with other systems seamlessly, all while maintaining top performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "C# Mobile App Development",
            role: "Our C# developers have extensive expertise creating mobile applications. They make effective use of the capabilities of the language to create feature-rich, cross-platform apps for iOS and Android that run smoothly and offer optimal performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "C# Server-side Development",
            role: "With a strong foundation in server-side programming, our C# experts are able to create scalable, secure, and high-performing backend systems that guarantee dependable application operations and smooth data processing.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "C# Integration Services",
            role: "Our C# developers excel in integration services, leveraging the language's versatility to seamlessly integrate disparate systems, APIs, and data sources, ensuring smooth communication and efficient data exchange for optimized workflows.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "C# Cloud Development",
            role: "In order to build scalable, durable, and reasonably priced cloud-native solutions on platforms like Azure, AWS, and Google Cloud, our C# experts specialize in cloud development. They do this by utilizing the language's advantages and guaranteeing smooth deployment and maintenance.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "C# Migration",
            role: "When migrating legacy systems to contemporary C# settings, our C# engineers can handle it with ease, guaranteeing data integrity, functionality preservation, and improved performance for better business operations.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "C# Development Consulting",
            role: "Our C# developers provide professional consulting services, offering technical know-how and strategic direction to maximize C# development projects, guaranteeing effective solutions in line with customers' business objectives and industry best practices.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "C# Support & Maintenance",
            role: "The safety, security, and peak performance of C# applications are guaranteed throughout their lifecycle by our team of expert C# developers, who also offer quick assistance, bug patches, and upgrades.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "C# SaaS Development",
            role: "Our C# engineers are experts at developing Software as a Service (SaaS) solutions. They make the most of the features of the language to build scalable, secure, and adaptable systems that guarantee a flawless user experience, deployment, and administration.",
            ratingNumber: "Learn more",
        },


    ]

    const Cposts = [{
        id: 1,
        title: "E-commerce Platform Enhancement",
        description: "Redesigning its platform for improved efficiency and scalability, the business hires specialized C# developers with e-commerce experience. They solidify the startup's position in the market by improving user experience and increasing sales using caching techniques and database improvements.",
        coverUrl: Co1,

    },
    {
        id: 2,
        title: "Mobile App Development",
        description: "Native iOS and Android apps are successfully launched by the software company thanks to the hiring of committed C# developers with Xamarin skills. Positive customer experiences result in favorable evaluations and more revenue sources. The unified codebase maximizes market reach by ensuring effective updates and maintenance.",
        coverUrl: Co2,

    },
    {
        id: 3,
        title: "Enterprise Application Development",
        description: "Devoted C# developers with experience developing enterprise applications are employed by the organization. They work together closely to create a solid architecture, then they use agile techniques to build and test the application repeatedly. The end product is a cost-effective, simplified corporate tool that improves teamwork.",
        coverUrl:Co3,

    },

    ]

    return (
        <>
            <Header />
            <CHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "3rem" }} spacing={2}>
                <Typography variant="h2">
                    Our C# Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={CServe} />
            <NetExp plans={_NetpricingMarketing} />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Cprocess />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated C# Developers from Us</Typography>
            </Container>
            <WhyRe />
            <Discuss />
            <MarketingFeaturedPosts posts={Cposts} />
            <Cfaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}