import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import SW1 from 'src/assets/data/Images2/SW1.jpg';
import SW2 from 'src/assets/data/Images2/SW2.jpg';
import SW3 from 'src/assets/data/Images2/SW3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import SwiftFaqs from "./SwiftFaqs";
import SHero from "../Mobile Components/SHero";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import Swiftprocess from "../Mobile Components/Swiftprocess";

export default function SwiftView() {
    const SwiftServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom iOS Swift Development",
            role: "Our Swift developers are experts in developing customized iOS applications with a smooth UX/UI, strong security, and effective performance. They offer creative solutions made to fit your particular set of business requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Swift Upgradation",
            role: "Assuring compatibility with the most recent iOS versions, our Swift developers specialize in smooth app upgrades. They keep your software up to date with performance improvements, feature additions, and strong security.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Swift App Testing",
            role: "Our Swift developers are skilled in comprehensive app testing, guaranteeing flawless functionality on a range of iOS devices. To provide the best possible functionality and an outstanding user experience, they apply strict testing procedures.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Swift App Optimization",
            role: "At maximizing iOS app performance, our Swift developers are experts. They increase speed, efficiency, and user happiness by utilizing cutting-edge methods and resources, making sure your software stands out in the crowded market.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Migration to Swift",
            role: "Our team of proficient Swift engineers specializes in the easy transfer from legacy codebases to Swift, guaranteeing a flawless transition. They use their experience to restructure, improve, and future-proof your application for increased scalability and performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Swift App Maintenance & Support",
            role: "To maintain the seamless operation of your iOS app, our Swift developers provide professional maintenance and support services. You may concentrate on your company while they guarantee peak performance, fix problems, and give frequent updates.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Swift API Development & Integration",
            role: "Strong API creation and smooth iOS app integration are our Swift developers' areas of expertise. They provide effective, scalable, and safe solutions that are customized to your needs thanks to their knowledge of RESTful architecture and Swift frameworks.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Swift UI/UX Design",
            role: "Our Swift developers are experts in designing UI/UX for iOS apps in a way that is captivating. By utilizing Swift's contemporary features and design concepts, they produce aesthetically pleasing and user-friendly interfaces that improve user happiness and engagement.w",
            ratingNumber: "Learn more",
        },

    ]
    const Sposts = [{
        id: 1,
        title: "Food Delivery App Enhancement",
        description: "Swift's robust capabilities were utilized to optimize performance, and a group of committed developers was brought in to redesign the application in the language. Improved payment security, real-time tracking integration, and user interface improvement were the developers' main priorities.",
        coverUrl: SW1,

    },
    {
        id: 2,
        title: "Health and Fitness App Creation",
        description: "The software was designed and developed by a group of Swift developers who made use of the advanced features of the language to ensure a smooth interface with a range of wearable technology. To increase user interest, they integrated individualized exercise algorithms and real-time data tracking.",
        coverUrl: SW2,

    },
    {
        id: 3,
        title: " Financial Services App Overhaul",
        description: "The program needed to be completely redesigned, with an emphasis on security, usability, and performance for the Swift developers. They revamped the user interface to make it more intuitive and included real-time notifications and biometric login options.",
        coverUrl: SW3,

    },

    ]


    return (
        <>
            <Header />
            <SHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Swift Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={SwiftServe} />
            <Swiftprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Swift Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Sposts} />
            <SwiftFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}