import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import AN1 from 'src/assets/data/Images2/AN1.jpg';
import AN2 from 'src/assets/data/Images2/AN2.jpg';
import AN3 from 'src/assets/data/Images2/AN3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import AngularFaqs from "./AngularFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import Angprocess from "../Frontend Section Components/Angprocess";
import AngularHero from "../Frontend Section Components/AngularHero";



export default function AngularView() {
    const AngServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Angular App Development",
            role: "Creating adaptable, dynamic websites with flawless user interfaces is our specialty as Angular developers. Our scalable solutions are customized to meet your business needs by utilizing the most recent Angular features.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Real-time Apps Using Angular",
            role: "Using the power of Angular, our developers are adept at creating real-time apps. Every time, we guarantee flawless data flow and engaging user experiences for your users through live dashboards and collaboration tools.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Angular Consulting",
            role: "To maximize the potential of your Angular projects, our Angular consultants provide professional advice. We offer customized solutions to optimize the functionality of your application and guarantee long-term success, ranging from architecture design to performance optimization.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "API Development",
            role: "Strong APIs are expertly created by our Angular developers to fuel your applications. We create and develop safe, scalable APIs that easily interface with your frontend by utilizing Angular's features.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Angular Migration",
            role: "Our Angular developers are experts in providing seamless migration services, which guarantees an easy upgrade to a more recent version of Angular. Our proficiency in modernizing and reworking legacy code guarantees less interference and improved efficiency.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Dedicated Angular Developers",
            role: "High-performance web apps that are customized to meet your demands are expertly crafted by our committed Angular developers. They guarantee dependable solutions and flawless user experiences thanks to their knowledge of Angular's most recent features.",
            ratingNumber: "Learn more",
        },


    ]

    const Aposts = [{
        id: 1,
        title: "Recruitment Platform Upgrade ",
        description: "The firm updated its hiring platform with Angular by employing developers with the Angular framework. Advanced search engines, automated workflows, and responsive design were all features of the new platform. As a result, client satisfaction rose, response times decreased, and candidate placements increased by 30%.",
        coverUrl: AN1,

    },
    {
        id: 2,
        title: "Real Estate Property Management System",
        description: "Utilizing the Firebase backend and Angular framework, the business hired Angular developers to create a powerful property management system. Digital lease agreements were tracked by the agents, who could also arrange viewings and sell homes using the technology. This enhanced client communication, led to a 25% rise in property listings, and resulted in a 40% decrease in administrative responsibilities.",
        coverUrl: AN2
        
        ,

    },
    {
        id: 3,
        title: "Financial Dashboard Development",
        description: "The organization employed Angular developers to create a complex dashboard that integrated financial APIs and used Angular Material components. Performance data, warnings, and visualizations were all customisable on the interface. Consequently, investors and traders acquired important knowledge that enhanced their decision-making and resulted in a 25% boost in portfolio returns.",
        coverUrl: AN3,

    },

    ]

    return (
        <>

            <Header />
            <AngularHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "3rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Angular Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={AngServe} />
            <Angprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Angular Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Aposts} />
            <AngularFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}