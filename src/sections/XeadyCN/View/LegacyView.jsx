import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import News2 from "../Legacy Components/News2";
import Process from "../Legacy Components/Process";
import LegHero from "../Legacy Components/LegHero";
import WebServices from "../Web Components/WebServices";
import CustomNews from "../Custom Components/CustomNews";

export default function LegacyView() {
    const Legacys = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Infrastructure Modernization",
            role: "In order to keep up with the demands of the modern digital landscape, update your IT infrastructure. In order to ensure maximum performance and future-proof your business processes, our comprehensive modernization solutions improve scalability, security, and efficiency.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3715/3715170.png",
            name: "Cloud Migration",
            role: "Use our professional migration services to move your infrastructure to the cloud smoothly. We guarantee a seamless and effective migration process from planning to implementation, utilizing the scalability, flexibility, and affordability of cloud technology to advance your company.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Monolithic to Microservices",
            role: "Make the switch from monolithic architecture to microservices to gain agility and scalability. Our specialised methodology guarantees a smooth transition by disassembling big, inflexible systems into independently deployable, modular components, enabling your company to innovate and grow quickly.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13191/13191289.png",
            name: "UI/UX Modernization",
            role: "Improve user experiences and increase interaction with our services for UI/UX modernization. We update user interfaces with modern styles, simple navigation, and smooth interactions to make sure your digital platforms attract people and propel business growth in the current day.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5961/5961597.png",
            name: "Data Modernization",
            role: "With our data modernization services, you can provide your company with data-driven insights. We help you realize the full value of your data assets and support well-informed decision-making for company expansion by optimizing data infrastructure, improving data quality, and putting sophisticated analytics solutions into practice.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3141/3141158.png",
            name: "Digitalization",
            role: "Use our digitalization services to transform your company's operations and consumer interactions. We assist you in utilizing the power of digital innovation to improve productivity, streamline workflows, and maintain your competitive edge in today's digital environment. Our services range from digitizing manual procedures to deploying state-of-the-art technologies.",
            ratingNumber: "Learn more",
        },

    ]


    const mrketingposts2 = [{
        id: 1,
        title: "Migrating .NET Framework 4.7 Backend of a Large-scale Enterprise System to .NET Core 3.2",
        description: "A healthcare organization switched from a.NET Framework 4.7 system to a.NET Core 3.2 system in order to increase performance and scalability. In order to build features more quickly, they refactored code to improve its structure and architecture. They also overcome obstacles like having to choose stand-ins for missing.NET Framework libraries, duplicate the functionality of the target system, and implement new features while on the move. Improved user experience, quicker feature deployment, and increased scalability and performance were the results.",
        coverUrl: "https://www.outsystems.com/blog/-/media/images/blog/posts/migrating-from-net-framework-to-net-core/migrating-from-net-framework-to-net-core_02.png?updated=20240411150458",

    },
    {
        id: 2,
        title: " Legacy System Modernization for a Retail ISV",
        description: "To boost user performance and experience, a retail company updated its antiquated system. In order to overcome obstacles like outdated technology and user interface, trouble integrating new features, and constrained customization possibilities, they built a cloud-ready design with adjustable features and real-time notifications. Customer satisfaction rose, customization choices were expanded, and user experience and performance were all improved.",
        coverUrl: "https://itechindia.co/wp-content/uploads/2021/11/inner16.jpeg",

    },


    ]



    return (
        <>
            <Header />
            <LegHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ mb: 5, textAlign: "center", marginTop: "4rem" }}>
                Our Legacy Application Modernization Solutions
            </Typography>
            {/* <Typography variant="body" sx={{ fontSize: "19px", fontFamily: "sans-serif", alignItems: "center" }}>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
            </Typography> */}
            <WebServices teachers={Legacys} /><br /><br />
            <CustomNews />
            <Process />
            <News2 />
            <MarketingFeaturedPosts posts={mrketingposts2} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}