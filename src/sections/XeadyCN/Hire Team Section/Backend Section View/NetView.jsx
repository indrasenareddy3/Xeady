import { Stack, Container, Typography } from "@mui/material";

import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import NE1 from 'src/assets/data/Images2/NE1.jpg';
import NE2 from 'src/assets/data/Images2/NE2.jpg';
import NE3 from 'src/assets/data/Images2/NE3.jpg';
import { _testimonials, _NetpricingMarketing } from "src/_mock";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import NetFaqs from "./NetFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import Discuss from "../../Engage Components/Discuss";
import NetExp from "../Backend Section Components/NetExp";
import WebServices from "../../Web Components/WebServices";
import NetHero from "../Backend Section Components/NetHero";
import NetProcess from "../Backend Section Components/NetProcess";



export default function NetView() {
    const NetServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Azure Development Services",
            role: "Use the Azure Development Services knowledge of our.NET professionals to revolutionize your digital environment. With the help of our committed staff, unleash the full potential of Microsoft Azure with everything from cloud-native apps to Internet of Things solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "ASP.NET Web Application Development",
            role: "Utilize our.NET professionals' proficiency with ASP.NET Web Application Development to enhance your online presence. We create customized solutions that match your specific business needs, from dynamic websites to strong enterprise solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Universal App Development",
            role: "Take advantage of our.NET developers' proficiency in Universal App Development to enjoy smooth cross-platform functioning. We develop unified apps for Windows, iOS, and Android that provide consistent user experiences across platforms.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: ".NET Core Development",
            role: "Leverage the experience of our.NET professionals in.NET Core Development to grow your company. We use the power of.NET Core to create creative solutions for everything from microservices architecture to scalable web apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Application Lifecycle Management",
            role: "Use the Application Lifecycle Management experience of our.NET professionals to streamline your development process. We guarantee effective management and flawless delivery of your software projects from planning to deployment.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WPF Application Development",
            role: "Use the WPF application development skills of our.NET experts to improve user experiences. We create desktop apps for Windows platforms that enthrall and involve users, from user-friendly UI to compelling multimedia.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Xamarin Development",
            role: "Increase your reach by utilizing the Xamarin Development skills of our.NET experts. We develop cross-platform mobile apps that work flawlessly on both iOS and Android and offer native performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Dedicated Development Team",
            role: "With Dedicated Development Teams, our.NET professionals' experience can help you expedite your projects. Our knowledgeable experts will customize our services to meet your demands and guarantee effective teamwork and superior software projects.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "ASP.NET Enterprise Solutions",
            role: "Leverage the ASP.NET Enterprise Solutions experience of our.NET developers to strengthen your business. We offer reliable solutions customized to your company's specific needs, ranging from scalable web portals to sophisticated business apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Customization & .NET Integrations",
            role: "Our.NET experts' proficiency in customization and integrations can help you realize the complete potential of your software ecosystem. Simplify workflows and enhance corporate operations with the help of seamlessly integrated and customized.NET solutions.",
            ratingNumber: "Learn more",
        },


    ]

    const Netposts = [{
        id: 1,
        title: "Enterprise Web Application Development",
        description: "Using ASP.NET Core and contemporary frontend frameworks, the client set out to redesign their web apps by employing a committed team of.NET engineers. Using their combined experience, the team implemented microservices architecture, refactored code, and integrated cloud services to improve scalability and dependability.",
        coverUrl: NE1,

    },
    {
        id: 2,
        title: "Cross-Platform Mobile App Development",
        description: "The customer started a journey towards developing cross-platform mobile apps by hiring a committed group of.NET engineers with expertise in Xamarin development. Using the common codebase and Xamarin.Forms, the team created a mobile application that functioned flawlessly on both iOS and Android smartphones.",
        coverUrl: NE2,

    },
    {
        id: 3,
        title: "Cloud Migration and Integration",
        description: "A complete cloud migration and integration project was started by the customer by assembling a committed team of.NET experts with experience in Azure development services. With Azure technologies like Azure App Service, Azure SQL Database, and Azure Functions, the team mapped dependencies, examined current apps, and planned a smooth migration approach.",
        coverUrl: NE3,

    },

    ]


    return (

        <>
            <Header />
            <NetHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}

            <Stack spacing={2} sx={{ textAlign: "center", marginTop: "4rem" }}>
                <Typography variant="h2">
                    Our .NET Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={NetServe} />
            <NetExp plans={_NetpricingMarketing} />
            {/* <Price plans={_pricingMarketing2} /> */}
            <NetProcess />
            <main style={{ marginTop: "-4rem" }}>
                <Container>
                    <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated .Net Developers from Us</Typography>
                </Container>
                <WhyRe />
            </main>
            <Discuss />
            <MarketingFeaturedPosts posts={Netposts} />
            <NetFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />
            <Footer />
        </>
    )
}