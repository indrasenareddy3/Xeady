import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import MER1 from 'src/assets/data/Images2/MER1.jpg';
import MER2 from 'src/assets/data/Images2/MER2.jpg';
import MER3 from 'src/assets/data/Images2/MER3.jpg';
import MER4 from 'src/assets/data/Images2/MER4.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import MernFaqs from "./MernFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import MernHero from "../FullStack Components/MernHero";
import MernStack from "../FullStack Components/MernStack";
import WebServices from "../../Web Components/WebServices";
import Mernprocess from "../FullStack Components/Mernprocess";



export default function MernView() {

    const phpposts = [{
        id: 1,
        title: "Social Media Platform Upgrade",
        description: "The business redesigned its platform with Express.js and MongoDB for backend data management and React for the frontend interface, after employing MERN stack developers. Real-time messaging was made easier to implement using WebSocket thanks to Node.js.",
        coverUrl: MER1,

    },
    {
        id: 2,
        title: "Travel Booking Application Development",
        description: "Employing MERN stack developers allowed the firm to use Express.js and MongoDB for backend services and React for the frontend to create a solid solution. Booking flights, lodging, and activities was made easier by Node.js's ability to integrate with travel APIs.",
        coverUrl: MER2,

    },
    {
        id: 3,
        title: "Financial Dashboard Creation",
        description: "The organization created an advanced dashboard by employing MERN stack developers, utilizing Express.js and MongoDB for safe data storage and React for dynamic visualization. Updates to data and client notifications might be made in real time with Node.js.",
        coverUrl: MER3,

    },
    {
        id: 4,
        title: "E-learning Platform Expansion",
        description: "The firm was able to improve its platform by employing MERN stack developers, who used Express.js and MongoDB for backend functionality and React for the front end. Automated assessment systems and learning analytics technologies could be integrated with Node.js.",
        coverUrl: MER4,

    },

    ]

    const MernServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "MERN Stack Web Development",
            role: "Our MERN stack developers are experts at utilizing MongoDB, Express.js, React.js, and Node.js to create scalable, reliable web apps that offer excellent user experiences, great performance, and seamless integration.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "MERN Stack API Development",
            role: "In order to provide smooth data flow, excellent speed, and strong security for your apps, our MERN stack experts specialize in building effective, scalable APIs with MongoDB, Express.js, React, and Node.js.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Migration & Porting",
            role: "Our developers that specialize in MERN stack ensure that your projects migrate to MongoDB, Express.js, React, and Node.js as quickly and painlessly as possible thanks to their knowledge of seamless conversion and porting services.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "MERN Stack eCommerce Development",
            role: "Using MongoDB, Express.js, React.js, and Node.js, our MERN stack developers create high-performance eCommerce platforms that offer streamlined shopping experiences, safe transactions, and scalable solutions that are customized to your company's needs.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "MERN Stack SPA & Real-time App Development",
            role: "In order to provide quick, responsive, and engaging user experiences, our MERN stack developers are experts at creating Single Page Applications (SPAs) and real-time apps with MongoDB, Express.js, React, and Node.js.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Technical Maintenance & Support",
            role: "By offering thorough technical maintenance and support, our MERN stack developers make sure your apps function as intended, stay up to current, and run smoothly. They also provide timely troubleshooting and ongoing system improvements.",
            ratingNumber: "Learn more",
        },


    ]


    return (
        <>

            <Header />
            <MernHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <MernStack />
            <Stack sx={{ textAlign: "center" }} spacing={2}>
                <Typography variant="h2">
                    Our MERN Stack Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={MernServe} /><br /><br />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Mernprocess />
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginBottom: "4rem" }}>
                    Why Hire Dedicated MERN Stack Developers
                    from Us
                </Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={phpposts} />
            <MernFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}