import { Stack, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import P3 from 'src/assets/data/Images2/P3.jpg';
import P2 from 'src/assets/data/Images2/P2.jpg';
import P1 from 'src/assets/data/Images2/P1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import PrHero from "../../Product Components/PrHero";
import Discuss from "../../Engage Components/Discuss";
import WebServices from "../../Web Components/WebServices";
import ProductServe from "../../Product Components/ProductServe";
import Productprocess from "../../Product Components/Productprocess";
import ProductMethods from "../../Product Components/ProductMethods";

export default function ProductView() {
    const ProductServes = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Product Development",
            role: "Take use of our Custom Product Development services to get custom solutions. We engineer customized goods that flawlessly match your vision and go above and beyond your expectations, from conception to delivery. Come together and let's innovate.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Product Re-engineering",
            role: "Utilize our Product Re-engineering services to revitalize and optimize your goods. We revitalize current systems through creative redesign and modernization, improving user experience, scalability, and performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Product Enhancements",
            role: "With the help of our product enhancement services, maximize the potential of your products. By utilizing state-of-the-art technologies and industry best practices, we increase user satisfaction, performance, and features to promote long-term success.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Product Lifecycle Management",
            role: "Use our Product Lifecycle Management services to smoothly navigate each step. We provide all-inclusive solutions from conception to retirement that will maximize productivity, cut expenses, and extend the life of your goods.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Mobile & Web App Engineering",
            role: "Our Mobile & Web App Engineering services can help you to improve your online visibility. Our expertise lies in creating scalable and high-performing applications that engage users and propel your organization ahead, starting with the conception phase.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Legacy Product Transformation",
            role: "Our services for Legacy Product Transformation can help you unleash the power of your legacy systems. We bring obsolete systems up to date and make them more user-friendly, secure, and perform better to satisfy current market demands.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Implementation and System Integration",
            role: "Use our system integration and implementation services to improve productivity and streamline processes. We guarantee smooth processes and maximize productivity throughout your company by skillfully integrating new technologies into current systems.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Product Testing",
            role: "Boost creativity and surmount obstacles with our Product Engineering advisory services. Your team will be able to move on with product development with confidence and success thanks to our professional advice and strategic insights.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Product Support & Maintenance",
            role: "With the help of our Product Support & Maintenance services, you can guarantee durability and dependability. We support your goods continuously to ensure optimal functionality and happy consumers by providing updates, troubleshooting, and assistance.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Product Engineering consulting",
            role: "Our Product Engineering Consulting can help you unleash your creativity. We provide professional direction, strategic insights, and customized solutions to successfully navigate your product development path from conception to completion.",
            ratingNumber: "Learn more",
        },


    ]

    const Cloudposts = [{
        id: 1,
        title: "SaaS Platform Transformation ",
        description: "The user experience and architecture of the SaaS platform were thoroughly evaluated by our product engineering team. Utilizing cloud-native technology, we updated the system's usability by redesigning the user interface and putting automated testing procedures in place.",
        coverUrl: P1,

    },
    {
        id: 2,
        title: " IoT Device Innovation ",
        description: "We worked closely with the startup, using our product engineering services, to design and build the IoT gadget from concept to prototype. Our primary objectives were to maximize connectivity, guarantee data security, and improve user experience by implementing user-friendly interfaces.",
        coverUrl: P2,

    },
    {
        id: 3,
        title: "E-Commerce Platform Optimization",
        description: "Our group thoroughly examined the architecture of the platform to find any bottlenecks and potential areas for enhancement. We shortened checkout procedures, added tailored recommendation algorithms, and performed speed enhancements.",
        coverUrl: P3,

    }

    ]


    return (
        <>
            <Header />
            <PrHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Product Engineering Services
                </Typography>

            </Stack><br />
            <WebServices teachers={ProductServes} />
            <Productprocess />
            <ProductMethods />
            <ProductServe />
            <Discuss />
            <MarketingFeaturedPosts posts={Cloudposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}