import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import DJI1 from 'src/assets/data/Images2/DJI1.jpg';
import DJI2 from 'src/assets/data/Images2/DJI2.jpg';
import DJI3 from 'src/assets/data/Images2/DJI3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import DFaqs from "./DFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import Dhero from "../Backend Section Components/Dhero";
import WebServices from "../../Web Components/WebServices";
import Dprocess from "../Backend Section Components/Dprocess";



export default function DjangoView() {
    const CServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Web Application Development",
            role: "Get the best of custom web application development from our Django developers. For the success of your project, rely on our experience with both frontend and backend development.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Web Services & API Development",
            role: "Our knowledgeable Django developers can help you realize the full potential of your APIs and online services. We have experience creating dependable, scalable solutions that are customized to your needs, from RESTful APIs to SOAP services.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Django Web application Maintenance & Support",
            role: "With our committed maintenance and support services, you can make sure your Django web application lasts a long time and functions well. Our Django experts have the know-how to maintain the stability, security, and smooth operation of your program.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "MVP Development",
            role: "Utilizing the experience of our Django experts, launch your Minimum Viable Product (MVP) with confidence. To effectively realize your idea, we specialize in scalability, rapid development, and iterative improvements.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Migration to Django",
            role: "Switch to Django with ease thanks to our skilled developers. We provide smooth migration services, customized to your needs, from outdated systems to contemporary frameworks, guaranteeing the least amount of downtime and optimal productivity.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Django Web Application Testing",
            role: "Improve the quality of your Django web application with our professional testing services. To guarantee the best possible performance, security, and user experience, our Django engineers are experts in thorough testing procedures.",
            ratingNumber: "Learn more",
        },



    ]

    const Laraposts = [{
        id: 1,
        title: "Travel Booking Platform Optimization",
        description: "The client's travel booking platform was successfully optimized by employing committed Django engineers with scalability and performance optimization experience. In order to improve platform responsiveness, the team set up caching techniques, performed extensive performance audits, and streamlined database queries.",
        coverUrl: DJI1,

    },
    {
        id: 2,
        title: "Real Estate Management System Development",
        description: "Through the hire of committed Django developers with real estate software development experience, the client created a feature-rich property management system. Together with integrating property listing APIs and implementing sophisticated search capabilities, the team also constructed a safe client site for transaction administration.",
        coverUrl: DJI2,

    },
    {
        id: 3,
        title: "Social Networking Platform Enhancement",
        description: "The customer improved the scalability and added new features to their platform by recruiting Django developers with a focus on social networking platform development. In order to improve user interactions and platform performance, the team deployed real-time messaging, notifications, and content control technologies.",
        coverUrl: DJI3,

    },

    ]
    return (
        <>
            <Header />
            <Dhero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Django Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={CServe} />
            <Dprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Django Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Laraposts} />
            <DFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />
            <Footer />
        </>
    )
}