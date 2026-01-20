import { Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import M1 from 'src/assets/data/Images2/M1.jpg'

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Steps from "../App Components/Steps";
import Why from "../HireTeam Components/Why";
import APPHero from "../App Components/APPHero";
import AppProcess from "../App Components/AppProcess";
import WebServices from "../Web Components/WebServices";


export default function AppView() {

    const App = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2335/2335265.png",
            name: "Legacy App Modernization",
            role: "Modernize obsolete systems using our services to bring them back to life. We evaluate legacy applications, plan updates, and carry out smooth migrations to guarantee improved performance, scalability, and compliance with changing business requirements. Put your trust in us for your digital transformation.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5675/5675005.png",
            name: "Blockchain",
            role: "Utilize our blockchain services to discover the potential of decentralized technology. We are experts at creating blockchain solutions that are safe, open, and effective for your particular requirements. Our solutions promote trust, immutability, and creativity across a range of sectors.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5813/5813716.png",
            name: "iOS App Development",
            role: "Our proficiency in developing iOS apps will help you to enhance your brand. We design and develop user-focused apps that are compatible with the Apple ecosystem from conception to release. Your app will look great on every iOS device thanks to its sophisticated design and flawless functioning.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/12131/12131635.png",
            name: "Android App Development",
            role: "Use our Android app development services to grow your business. Our knowledgeable staff creates and constructs unique apps that are tailored for the Android operating system. We create top-notch apps that connect with your audience, from user-friendly UIs to strong backend systems.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Native and cross-platform solutions",
            role: "With our cross-platform and native development services, you may benefit from the best of both worlds. Our customized solutions ensure the best possible user experience and business success, regardless of your preference for platform-specific performance or wider reach.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Second platform app development",
            role: "Our second platform development services might help your app reach a wider audience. By utilizing pre-existing codebases, we can quickly and effectively translate your software to new platforms, expanding your user base and opening up new business opportunities all the while preserving accuracy and quality.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1260/1260111.png",
            name: "UI/UX Design",
            role: "Enrich user experiences by utilizing our services for UI/UX design. Our interfaces are designed with a combination of creativity and utility to capture and engage users. To guarantee smooth interactions and deep relationships with your audience, we put user-centric design first from wireframing through prototype.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1924/1924237.png",
            name: "Consulting & Prototyping",
            role: "Use our consulting and prototyping services to navigate difficult obstacles and validate concepts. Before making additional development investments, our skilled team helps you visualize concepts, get feedback, and make well-informed decisions by creating interactive prototypes and offering strategic assistance.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2839/2839220.png",
            name: "Automated QA & Testing",
            role: "With our automated QA and testing services, you can guarantee faultless performance and dependability. We undertake thorough testing using state-of-the-art tools and processes, discovering and resolving issues quickly to deliver high-quality, bug-free software solutions on schedule and within budget.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Power management, notification & geofencing",
            role: "Using our power management, notification, and geofencing technologies, you can maximize energy utilization and improve user engagement. Your mobile applications will run flawlessly and provide a richer user experience thanks to the effective algorithms we design for battery consumption, tailored notifications, and location-based triggers.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Embedded Android Development and Customization",
            role: "Utilizing our Android development and modification services, you can unleash the power of embedded systems. In order to precisely and effectively satisfy your unique hardware and software needs, we specialize in customizing Android solutions for embedded devices, optimizing performance, and integrating bespoke features.",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5316/5316870.png",
            name: "Maintenance & Post Warranty Support",
            role: "Count on our thorough maintenance and post-warranty support services to extend the lifespan and dependability of your software solutions. With the goal of minimizing downtime and optimizing productivity, our committed team offers prompt updates, troubleshooting, and continuous support to resolve any problems and maintain your systems.",
            ratingNumber: "Learn more",
        },

    ]

    const Types = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/7075/7075373.png",
            name: "Native Mobile App Development",
            role: "Our expertise lies in developing native mobile applications for iOS and Android platforms, creating high-performing solutions that meet your business objectives and offer remarkable user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/7075/7075369.png",
            name: "Hybrid Mobile App Development",
            role: "Our cross-platform solutions provide flexibility, efficiency, and smooth user experiences across many devices and platforms. We achieve this by utilizing hybrid mobile app development, which combines web technology with native capabilities.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2335/2335265.png",
            name: "Progressive Web App Development",
            role: "Our area of expertise is developing progressive web apps, which employ web technologies to create user experiences that are quick, dependable, and entertaining while operating on a variety of platforms and devices.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9254/9254102.png",
            name: "Wearables and Embedded Software",
            role: "We are experts at developing wearables and embedded software, developing cutting-edge solutions that improve usability and functionality for a variety of gadgets and applications in a variety of sectors.",
            ratingNumber: "Learn more",
        }


    ]

    const AppPosts = [{
        id: 1,
        title: "Tangeloo - Produce-Bartering App",
        description: "Tangeloo is an app designed to help home gardeners exchange or sell their products with neighbors. The application was made for iOS and Android smartphones. Through the app, users can connect with other local gardeners, browse available things, and list their harvest. The software also has functions for handling transactions, keeping track of inventory, and giving users a social network on which to exchange advice and ideas.",
        coverUrl: M1,

    },
    {
        id: 2,
        title: "Custom Mobile App Development for a Real Estate Company",
        description: "A real estate business hired IndiaNIC to create a unique mobile app that assisted consumers in finding and buying homes. Users could traverse the real estate market with the app's capabilities, which included maps, search filters, and property listings. To help with communication between buyers and sellers, the app also had a chat function.",
        coverUrl: "https://inoxoft.com/wp-content/uploads/2022/08/1@3x-80-2-scaled.jpg",

    },


    ]


    return (
        <>
            <Header />
            <APPHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: 'center', marginTop: "4rem" }}>
                Our Custom Mobile App Development Services
            </Typography><br />
            <WebServices teachers={App} />
            <AppProcess />
            <Typography variant="h2" sx={{ textAlign: 'center', marginTop: "-3rem" }}>
                Type of Apps We Work For
            </Typography><br />
            <WebServices teachers={Types} /><br /><br />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Steps />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Team from Us</Typography>
            </Container>
            <Why />
            <MarketingFeaturedPosts posts={AppPosts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}