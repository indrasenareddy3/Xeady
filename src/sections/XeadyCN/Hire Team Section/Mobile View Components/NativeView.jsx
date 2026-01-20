import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import NA1 from 'src/assets/data/Images2/NA1.jpg';
import NA2 from 'src/assets/data/Images2/NA2.jpg';
import NA3 from 'src/assets/data/Images2/NA3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import NatFaqs from "./NatFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import NatHero from "../Mobile Components/NatHero";
import WebServices from "../../Web Components/WebServices";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";


export default function NativeView() {



    const NativeServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Mobile App Development",
            role: "Our React Native developers are experts in creating custom mobile apps that are scalable, user-friendly, and satisfy your business objectives while improving user engagement. They also offer seamless cross-platform performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "React Native Migration",
            role: "Our React Native developers are experts at seamless conversion, so when your app moves to React Native, it will do so with better performance, cross-platform compatibility, and a better user experience—all while preserving data integrity.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "React Native Support & Maintenance",
            role: "With frequent updates, bug patches, and performance optimizations catered to your requirements, our React Native developers ensure that your app remains safe, up to current, and highly functional.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "React Native Consulting",
            role: "Tailored to your business objectives, our React Native developers provide professional consulting services that include code reviews, best practices, and strategic direction to maximize the performance, scalability, and user experience of your app.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Mobile App Backend & API Development",
            role: "The backend and API development of mobile apps is an area of expertise for our React Native developers. They provide dependable, scalable, and secure solutions that guarantee smooth data management, performance, and integration for your app's requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hire Dedicated React Native Developers",
            role: "Employ our committed React Native developers for premium mobile app solutions. We provide knowledge, dependability, and individualized support to guarantee the success of your app and flawless cross-platform operation.",
            ratingNumber: "Learn more",
        },


    ]

    const Nposts = [{
        id: 1,
        title: "Launching a Cross-Platform Social Networking App",
        description: "The business made the decision to bring on React Native developers in order to take advantage of the framework's simultaneous creation of iOS and Android apps. Via Toptal, they sought out developers, emphasizing those with robust JavaScript and React Native expertise.",
        coverUrl: NA1,

    },
    {
        id: 2,
        title: " Improving User Experience for an E-Commerce Platform",
        description: "Experienced in UI/UX design, the organization brought on React Native developers. Using LinkedIn, they identified prospects, and in order to make sure there was a suitable fit, they held in-depth interviews. Performance enhancement and interface improvement were the developers' main priorities.",
        coverUrl: NA2,

    },
    {
        id: 3,
        title: "Streamlining Maintenance for a Fitness App",
        description: "They made the decision to hire React Native engineers from Upwork in order to centralize development. In order to make updates and maintenance easier, the team sought to combine the several codebases into a single React Native project.",
        coverUrl: NA3,

    },

    ]

    const NCards = [
        {
            id: 1,
            icon: "https://cdn-icons-png.flaticon.com/128/15484/15484303.png",
            name: "Node.js",

        },
        {
            id: 2,
            icon: "https://img.icons8.com/?size=50&id=114956&format=png",
            name: "Laravel",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=XPdRFanRZtNK&format=png",
            name: "Django",

        },
        {
            id: 4,
            icon: "https://cdn-icons-png.flaticon.com/128/15466/15466100.png",
            name: ".Net",

        },





    ]


    return (
        <>
            <Header />
            <NatHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our React Native Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={NativeServe} /><br />
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginTop: "3rem", marginBottom: "-4rem" }}>
                    We build backend for React Native apps using the following stacks
                </Typography>
            </Container>
            <CategoryHotNew categories={NCards} />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated ReactNative Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Nposts} />
            <NatFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}