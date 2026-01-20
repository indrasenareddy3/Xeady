import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import RE1 from 'src/assets/data/Images2/RE1.jpg';
import RE2 from 'src/assets/data/Images2/RE2.jpg';
import RE3 from 'src/assets/data/Images2/RE3.jpg';
import Next from 'src/assets/data/Images2/Next.png';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import MarketingServicesHowItWork from "src/sections/_marketing/services/marketing-services-how-it-work";

import ReactFaqs from "./ReactFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import FrontService from "../../Web Components/FrontService";
import ReactHero from "../Frontend Section Components/ReactHero";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";
import Reactprocess from "../Frontend Section Components/Reactprocess";



export default function ReactView() {
    const ReactServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Hire Dedicated React.js Developers",
            role: "Our talented React.js engineers are excellent at building responsive, dynamic websites. They provide scalable, high-performance solutions that are customized to your business needs by utilizing React's most recent capabilities.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "React.js Web Application Development",
            role: "We specialize in creating dynamic, high-performing web applications with React.js developers. Our component-based architecture in React allows us to create scalable and responsive solutions that are customized to meet your business goals.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "PWA & SPA Development",
            role: "We have exceptional PWA and SPA developers that specialize on React.js. Their applications are designed to be quick loading, offline, and highly performant, meeting your business objectives. They also offer seamless user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "React.js Testing",
            role: "Assuring dependable and sturdy solutions, our React.js developers are proficient in thorough testing. Our software is free of errors and satisfies your business needs. We use technologies like Jest and Enzyme to achieve this.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Test Driven Development",
            role: "Code quality and dependability are guaranteed by our React.js developers' proficiency with Test Driven Development (TDD). We produce dependable, stable apps that precisely match your requirements by drafting tests before coding.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "React.js Maintenance & Support",
            role: "In order to keep your apps current, safe, and functional, our React.js developers offer thorough maintenance and support services. We take care of upgrades, bug repairs, and optimizations specific to your company's requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: " Architecture & Design",
            role: "Our React.js developers are experts in design and architecture, producing scalable and long-lasting solutions. We create reliable applications that are customized to meet your company objectives, with an emphasis on performance and best practices.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Migrate to React.js",
            role: "Better performance and scalability are guaranteed by our expert React.js developers, who excel in smooth migrations. To improve the usability and efficiency of your application, make advantage of their experience to ensure a seamless transition to React.js.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "DevOps for React.js",
            role: "Development and deployment are streamlined by our React.js developers integrating DevOps principles. Gain from effective scaling, automated testing, and continuous integration to create dependable and strong React.js apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "React.js Consulting",
            role: "For project optimization, our React.js developers provide knowledgeable advice. Learn how to improve the performance, architecture, and best practices of your React.js applications and take them to the next level.",
            ratingNumber: "Learn more",
        },


    ]

    const Rposts = [{
        id: 1,
        title: "SaaS Application Development ",
        description: "Through the employment of React.js developers, the startup created a feature-rich application that included smooth navigation and user-friendly user interfaces. Redux effectively handled the application state, and React's virtual DOM ensured quick rendering throughout. Within the first three months of its release, the SaaS program had over 1,000 users. It gained popularity quickly.",
        coverUrl: RE1,

    },
    {
        id: 2,
        title: "Learning Management System (LMS) Development",
        description: "The organization used React.js developers to build an intuitive learning management system (LMS) with interactive teaching resources and progress monitoring tools. React's component-based architecture made it possible to customize and develop features quickly. The LMS gained recognition for its user-friendly interface and witnessed a 40% surge in course enrollments.",
        coverUrl: RE2,

    },
    {
        id: 3,
        title: "Event Management Application Development",
        description: "An user-friendly application with functions including event booking, ticketing, and attendee management was created by the organization with the hire of React.js engineers. Navigating and customizing React was made easy by its component-based architecture. An increase of 50% in event registrations was brought about by the application, and the organizers of the events gave it positive feedback.",
        coverUrl: RE3,

    },

    ]

    const Reactserve = [

        {
            id: "1",

            role: "Our proficiency with Next.js guarantees dynamic, server-side-rendered React apps. Experience the best possible online with improved SEO, smooth scalability, and optimum performance.",

            avatarUrl: Next
        },
        {
            id: "2",

            role: "Static webpages that are scalable, safe, and quick are made possible by our Gatsby knowledge. Utilize cutting-edge technologies and performance optimization to achieve great SEO and user experience.",

            avatarUrl: "https://cdn.iconscout.com/icon/free/png-512/free-gatsby-11796866-9632971.png?f=webp&w=256"
        },
        {
            id: "3",

            role: "We can customize solutions to meet your specific demands thanks to our expertise with custom React frameworks. Optimize efficiency, flexibility, and scalability by utilizing custom React applications created just for your company.",

            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2989/2989861.png"
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/919/919832.png",
            role: "Apps that are reliable and type-safe are guaranteed by our proficiency with TypeScript and React. Increase developer productivity, maintainability, and code quality in your React projects with accurate typing and smooth integration.",


        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1126/1126012.png",
            role: "Building fast, cross-platform mobile applications is made possible by our proficiency with React Native. Experience iOS and Android deployment that is smooth, native-like functionality, and efficient development.",

        },

        {
            id: "6",
            avatarUrl: "https://img.icons8.com/?size=80&id=3VGtaw5gCc8T&format.png",
            role: "Your React apps will have effective state management thanks to our Redux expertise. Improve the efficiency and maintainability of your projects by achieving scalable architecture, easy debugging, and predictable behavior.",

        },


    ]

    const BackCards = [
        {
            id: 1,
            icon: "https://img.icons8.com/?size=32&id=FQlr_bFSqEdG&format.png",
            name: "Node.js",

        },

        {
            id: 4,
            icon: "https://img.icons8.com/?size=50&id=114956&format.png",
            name: "Laravel",

        },
        {
            id: 5,
            icon: "https://img.icons8.com/?size=50&id=XPdRFanRZtNK&format.png",
            name: "Django",

        },
        {
            id: 6,
            icon: "https://cdn-icons-png.flaticon.com/128/14195/14195589.png",
            name: ".Net",

        },



    ]




    return (
        <>
            <Header />
            <ReactHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our  React.js Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={ReactServe} /><br /><br />
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
                Our React FrameWork Expertise
            </Typography><br />
            <FrontService teachers={Reactserve} /><br /><br /><br />
            <Typography variant="h2" sx={{ textAlign: "center", marginBottom: "-4rem" }}>
                Expertise with Related Technologies
            </Typography>
            <CategoryHotNew categories={BackCards} />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Reactprocess />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated React Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Rposts} /><br /><br /><br /><br /><br />
            <Typography variant="h2" sx={{ textAlign: "center" }}>
                Not Just React.js - You can Build a Complete Team
            </Typography><br />
            <MarketingServicesHowItWork />
            <ReactFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}