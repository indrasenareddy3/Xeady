import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import U1 from 'src/assets/data/Images2/U1.jpg';
import U2 from 'src/assets/data/Images2/U2.jpg';
import U3 from 'src/assets/data/Images2/U3.jpg';
import U4 from 'src/assets/data/Images2/U4.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import UIFaqs from "./UIFaqs";
import UIFor from "../UI Components/UIFor";
import UXHero from "../UI Components/UXHero";
import UIprocess from "../UI Components/UIprocess";
import Discuss from "../Engage Components/Discuss";
import WebServices from "../Web Components/WebServices";

export default function DesignView() {

    const DeServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Information Architecture",
            role: "Unleash the information architecture's intuitive potential. Our UI/UX Design Services streamline user flows, navigation, and content organization to produce flawless digital experiences that wow your clients.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Mobile App UX",
            role: "Use our UI/UX Design Services to transform your mobile application. Customized user experiences that increase interaction, encourage sales, and distinguish your company in a crowded market",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "UI/UX Consulting",
            role: "With the help of our UI/UX consulting services, transform your online presence. Exceptionally designed user experiences that boost interaction, encourage conversions, and distinguish your company in a crowded market.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Cross-Platform UX Development",
            role: "In order to guarantee consistent and smooth user experiences, Cross-Platform UX Development integrates design ideas across media. Through our service, users' engagement and pleasure are increased across a variety of platforms by optimizing usability, functionality, and aesthetics.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "UX Workshops",
            role: "User-centered design principles are taught in-depth at UX Workshops, which empower teams and encourage creativity. We hone techniques, generate ideas for fixes, and develop a thorough comprehension of customer requirements through our seminars.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Wireframe design",
            role: "Concepts are translated into visual blueprints through wireframe design, which defines functionality and layout. Before delving into in-depth interface design and development, our service creates skeletons to promote cooperation and alignment.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Low Fidelity Designs",
            role: "Low Fidelity Designs focuses on structure and flow and provides conceptual sketches with little detail. Our service quickly develops concepts to encourage early input and iteration for effectively improved customer experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Clickable Prototypes",
            role: "In order to facilitate stakeholder validation and usability testing, clickable prototypes mimic user interaction with functional elements. With the help of interactive representations made by our service, users' experiences are continuously improved for maximum engagement and functionality.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Web Design",
            role: "Creating aesthetically pleasing and user-friendly digital interfaces is the domain of web design skills. To create captivating and easily navigable online experiences, our service prioritizes user-centric layouts, fluid navigation, and smart design.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "UX Design Optimization",
            role: "Through the improvement of usability, accessibility, and engagement, UX Design Optimization elevates digital experiences. Our service uses data analysis, user feedback, and iterative testing to continuously increase user satisfaction and interface effectiveness.",
            ratingNumber: "Learn more",
        },

    ]

    const mrketingposts4 = [{
        id: 1,
        title: "UI/UX Design for a Video Creation Platform",
        description: "UX designer Sascha was hired to redesign version 2.0 of a video creation platform, incorporating new functionalities that would complement the current look. The objective was to develop a platform that was easy to use and had better editor features. In order to make text editing simple to use and accessible, the designer incorporated side and top navigation bars using a standard text editor style. This case study emphasizes how crucial it is to address user concerns and integrate research findings into the redesign in order to develop a platform that actively meets the demands of users.",
        coverUrl: U1,

    },
    {
        id: 2,
        title: "UI/UX Design for a Religious Non-Profit Organization ",
        description: "For a religious non-profit organization, this project involved developing an internal and customer-facing portal that gathers priest survey data, assembles visual findings, and offers an intuitive user interface. The goal of the design was to produce a unified, eye-catching style that complements the company's core values. This case study emphasizes how crucial it is to comprehend the goals, requirements, and constraints of the client in order to develop a UI/UX design that is consistent with their vision.",
        coverUrl: U2,

    },

    {
        id: 3,
        title: "UI/UX Design for a Software Company",
        description: "A software company had no mobile application and an antiquated user interface (UI) with poor performance. Following a protracted process of design modifications, user testing, and revisions, the business observed a marked improvement in the speed and efficiency with which customers were able to do jobs. Customer contentment increased to 85% from 47%. This case study emphasizes how crucial user testing and iterative design are to producing a flawless user experience.",
        coverUrl: U3,

    },
    {
        id: 4,
        title: "UI/UX Design for a Retail Company",
        description: "Online sales were being hindered by Retail Company Rex's ineffective checkout mechanism. The UI/UX designers got to work expediting the checkout procedure and minimizing customer annoyances. These modifications increased productivity on all of their platforms, which in turn led to a 30% increase in sales conversions from desktop and mobile users. In order to provide a great user experience, this case study emphasizes how crucial it is to comprehend user needs and streamline procedures.",
        coverUrl: U4,

    },



    ]


    return (
        <>
            <Header />
            <UXHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ mb: 5, textAlign: "center", marginTop: "4rem" }}>
                UI/UX Design Services
            </Typography>
            <WebServices teachers={DeServe} />
            <UIprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <UIFor />
            <Discuss />
            <MarketingFeaturedPosts posts={mrketingposts4} />
            <UIFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}