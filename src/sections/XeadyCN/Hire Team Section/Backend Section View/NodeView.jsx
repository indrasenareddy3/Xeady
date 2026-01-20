import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import Koa from 'src/assets/data/Images2/Koa.png';
import Nod1 from 'src/assets/data/Images2/Nod1.jpg';
import Nod2 from 'src/assets/data/Images2/Nod2.jpg';
import Nod3 from 'src/assets/data/Images2/Nod3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import MarketingServicesHowItWork from "src/sections/_marketing/services/marketing-services-how-it-work";

import NodeFaqs from "./NodeFaqs";
import Why from "../../HireTeam Components/Why";
import WebServices from "../../Web Components/WebServices";
import NodeHero from "../Backend Section Components/NodeHero";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";
import NodeProcess from "../Backend Section Components/NodeProcess";

export default function NodeView() {
    const NodeServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Node.js Web App Development",
            role: "Get customized solutions from our Node.js specialists. Our developers specialize in creating unique solutions that improve user experience, scalability, and performance, from powerful APIs to dynamic web apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Dedicated Node.js Developers",
            role: "Discover Node.js's full potential with the help of our committed developers. Our team's proficiency in developing scalable, high-performance applications guarantees smooth integration, sturdy architecture, and creative solutions customized to meet your requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Real-time Applications",
            role: "Meet our Node.js developers and discover the potential of real-time. Our proficiency with Node.js guarantees quick response times and smooth user experiences in your real-time apps, ranging from chat programs to live streaming services.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Node.js for Mobile & Web Apps",
            role: "With our Node.js knowledge, you can improve your mobile and online apps. Utilizing Node.js's adaptability, our developers create scalable, high-performing solutions that easily connect across platforms to guarantee the best possible user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Node.js Application Re-Engineering",
            role: "Makeover your outdated apps with our Node.js re-engineering knowledge. Our developers revitalize antiquated systems by utilizing Node.js to improve scalability, performance, and maintainability in order to achieve long-term success in the ever-changing modern environment.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Node.js Application Modernization",
            role: "Utilize our Node.js experience to modernize your applications. By utilizing Node.js to improve scalability, agility, and user experiences, our developers specialize in reviving legacy systems and make sure your applications stay competitive in the rapidly evolving digital ecosystem of today.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "API Development for Legacy Applications",
            role: "Make the most of your legacy apps by utilizing our Node.js API development knowledge. Our developers specialize in the smooth integration of contemporary APIs with legacy systems, making use of Node.js to improve functionality, scalability, and interoperability to provide future-proof solutions and optimum performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Node.js Web App Support & Maintenance",
            role: "We offer professional support and maintenance services to guarantee your Node.js web apps run smoothly. Our engineers provide all-encompassing support, guaranteeing your apps always operate smoothly and securely. This includes performance optimization, security updates, bug repairs, and ongoing monitoring.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Custom Database Development",
            role: "Consult our Node.js developers for specialized database solutions. Our expertise lies in creating bespoke databases that maximize efficiency, expandability, and information administration to meet your unique requirements, from conceptualization to execution.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Node.js Consulting",
            role: "Utilize our knowledgeable consulting services to elevate your Node.js projects. Our Node.js developers provide strategic direction and creative solutions for everything from architecture design to performance optimization, ensuring your projects succeed with optimum efficiency and scalability.",
            ratingNumber: "Learn more",
        },


    ]

    const Serve2 = [

        {
            id: "1",
            avatarUrl: "https://img.icons8.com/?size=64&id=2ZOaTclOqD4q&format.png",

            role: "Using our experience, unlock the power of Express.js for real-time communication, authentication, database integration, testing, deployment best practices, and setup.",

        },
        {
            id: "2",
            avatarUrl: "https://cdn.iconscout.com/icon/free/png-512/free-meteor-84-1175144.png?f=webp&w=256",

            role: "Learn about Meteor's capabilities with our experience: quick app creation, instantaneous updates, smooth client-server connection, MongoDB integration, and easy deployment.",

        },
        {
            id: "3",
            avatarUrl: "https://cdn.iconscout.com/icon/premium/png-512-thumb/s-11899338-9712852.png?f=webp&w=256",

            role: "Discover the power of Socket.IO with our knowledge: web sockets, event-driven design, real-time bidirectional communication, and reliable scalability for contemporary applications.",

        },
        {
            id: "4",
            avatarUrl: Koa,

            role: "Take use of our knowledge and explore Koa, a Node.js middleware framework that is expressive, lightweight, and modular. Discover the potential of middleware composition, async/await, and efficient request management.",

        },
        {
            id: "5",
            avatarUrl: "https://cdn.iconscout.com/icon/premium/png-512-thumb/sailboat-60-716985.png?f=webp&w=256",

            role: "Set out on a journey with Sails.js, our specialty: WebSocket support, ORM for database connectivity, RESTful API generation, MVC design, and real-time capabilities for smooth web application development",

        },
        {
            id: "6",
            avatarUrl: "https://cdn.iconscout.com/icon/free/png-512/free-node-js-3445765-2878691.png?f=webp&w=256",
            role: "With our experience in event-driven design, asynchronous programming, scalable backend development, familiarity with the ecosystem, and performance optimization for contemporary online apps, you can fully realize the promise of Node.js.",

        },


    ]


    const Nodeposts = [{
        id: 1,
        title: "Real-time Chat Application",
        description: "Using Socket.IO for real-time communication, the customer was able to construct a solid backend infrastructure by hiring a committed group of Node.js developers. The team enhanced scalability and performance by utilizing Node.js's non-blocking I/O mechanism, which led to platform-to-platform messaging that functioned flawlessly.",
        coverUrl: Nod1,

    },
    {
        id: 2,
        title: " E-commerce Platform Optimization",
        description: "The customer used Node.js and Express.js to move their backend to a microservices architecture by hiring a committed team of Node.js developers. Leveraging the event-driven architecture of Node.js, the team enhanced efficiency by introducing caching methods, optimizing database queries, and implementing asynchronous processing.",
        coverUrl: Nod2,

    },
    {
        id: 3,
        title: " IoT Data Processing Platform",
        description: "The customer was able to construct a highly scalable backend system utilizing Node.js and MQTT for IoT data ingestion by hiring a committed team of Node.js developers. The group created data processing pipelines and integrated with analytics tools for real-time insights, utilizing the event-driven design and lightweight runtime of Node.js.",
        coverUrl: Nod3,

    },

    ]


    const BackCards = [
        {
            id: 1,
            icon: "https://cdn-icons-png.flaticon.com/128/9089/9089183.png",
            name: "React",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/premium/png-512-thumb/vue-js-11217526-9200530.png?f=webp&w=256",
            name: "Vue.js",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=36387&format.png",
            name: "Angular",

        },
        {
            id: 4,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-django-10-458266.png?f=webp&w=256",
            name: "Django",

        },




    ]



    return (

        <>
            <Header />
            <NodeHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Node.js Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={NodeServe} /><br /><br />
            <Container>
                <Stack sx={{ textAlign: "center", marginBottom: "2rem" }} spacing={3}>
                    <Typography variant="h2">
                        Our Node.js Framework Expertise
                    </Typography>
                    <Typography variant="body" sx={{ color: "text.secondary", fontSize: "19px", fontFamily: "sans-serif" }}>
                        Empowering Innovation: Our Mastery of Node.js Frameworks
                    </Typography>
                </Stack>
            </Container>
            <WebServices teachers={Serve2} /><br /><br />
            <Typography variant="h2" sx={{ textAlign: "center" }}>
                Expertise with Related Technologies
            </Typography>
            <CategoryHotNew categories={BackCards} />

            <Container>
                <Typography variant="h2" sx={{ textAlign: "center" }}>
                    Not Just Node.js - You can Build a Complete Team with Us
                </Typography>
            </Container>
            <MarketingServicesHowItWork />
            <NodeProcess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container sx={{ marginTop: "8rem" }}>

                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Node Developers from Us</Typography>

                <Why />
            </Container>
            <MarketingFeaturedPosts posts={Nodeposts} />
            <NodeFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />
            <Footer />
        </>
    )
}