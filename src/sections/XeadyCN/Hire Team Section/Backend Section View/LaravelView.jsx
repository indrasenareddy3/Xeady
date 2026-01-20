import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import LA1 from 'src/assets/data/Images2/LA1.jpg';
import LA2 from 'src/assets/data/Images2/LA2.jpg';
import LA3 from 'src/assets/data/Images2/LA3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import LaraFaqs from "./LaraFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import LaraHero from "../Backend Section Components/LaraHero";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";
import LaraProcess from "../Backend Section Components/LaraProcess";

export default function LaravelView() {

    const LaraServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Laravel Application Development",
            role: "Our.NET engineers have broadened their knowledge to include Laravel application development, utilizing its robust features to create secure, high-performing, and scalable online solutions that meet your demands.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Lumen based Web Services & API Development",
            role: "Your business applications will have smooth integration, effective communication, and strong functionality thanks to the skill of our.NET experts, who also excel in developing Lumen-based web services and APIs.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Full-Text Search",
            role: "Utilizing cutting-edge algorithms and methodologies, our.NET engineers are experts in full-text search solutions, providing precise and effective search capabilities that improve user experience and generate revenue.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "SaaS Application Development",
            role: "In order to provide scalable, secure, and adaptable Software as a Service solutions that meet your company's demands, our.NET engineers excel at developing SaaS applications by utilizing the framework's extensive features.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Browser Testing & Automation",
            role: "Our.NET developers are skilled in browser automation and testing, making use of cutting-edge tools and frameworks to guarantee cross-browser interoperability, improve user experience, and expedite application development processes.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Laravel Maintenance & Support",
            role: "Although we specialize in.NET development, we can offer competent Laravel maintenance and support services to keep your Laravel apps secure, stable, and operating at peak efficiency.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Laravel based Website Development",
            role: "We can provide competent Laravel-based website development services, utilizing its powerful capabilities to construct scalable, secure, and user-friendly web solutions customized to your needs, even though our major competence lies in.NET programming.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Migrate to Laravel",
            role: "While.NET programming is our main specialty, we also provide Laravel migration knowledge, ensuring a seamless move, data integrity, and faster online applications.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Laravel Consulting",
            role: "Despite having a primary focus on.NET development, we also provide competent Laravel consulting services, offering technical insights and strategic direction to help you optimize your Laravel projects and meet your business goals.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Laravel API Integration",
            role: "We skillfully manage Laravel API integration using our.NET proficiency, guaranteeing smooth data exchange and communication between your apps for more functionality and a better user experience.",
            ratingNumber: "Learn more",
        },


    ]
    const Cards = [
        {
            id: 1,
            icon: "https://cdn.iconscout.com/icon/premium/png-512-thumb/laravel-2749296-2284686.png?f=webp&w=256",
            name: "Laravel",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-code-igniter-3628106-3030926.png?f=webp&w=256",
            name: "Code Igniter",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=25037&format=png",
            name: "YII Framework",

        },
        {
            id: 4,
            icon: "https://img.icons8.com/?size=48&id=78295&format=png",
            name: "Symfony",

        }




    ]



    const Laraposts = [{
        id: 1,
        title: "Enterprise Resource Planning (ERP) System Development ",
        description: "A group of committed Laravel developers with experience creating scalable online apps were employed by them. The platform's general performance was improved, new features were implemented, and the coding was optimized by the developers.",
        coverUrl: LA1,

    },
    {
        id: 2,
        title: "E-commerce Platform Enhancement",
        description: "A committed group of Laravel developers was employed by them to create an extensive ERP system that complied with their demands. Laravel's powerful features were used by the developers to construct modules for order processing, inventory management, invoicing, and reporting.",
        coverUrl: LA2,

    },
    {
        id: 3,
        title: "Content Management System (CMS) Development",
        description: "To create a unique content management system (CMS) with capabilities including content generation, editing, publishing, and version control, they hired a group of Laravel developers. Building a scalable and adaptable content management system (CMS) platform, the developers made use of Laravel's extensible architecture.",
        coverUrl: LA3,

    },

    ]


    return (

        <>
            <Header />
            <LaraHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack spacing={2} sx={{ textAlign: "center", marginTop: "3rem" }}>
                <Typography variant="h2">
                    Our Laravel Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={LaraServe} /><br /><br />
            <Typography variant="h2" sx={{ textAlign: "center" }}>
                We Work With Several PHP Frameworks
            </Typography><br />
            <CategoryHotNew categories={Cards} />
            <LaraProcess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Laravel Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Laraposts} />
            <LaraFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />
            <Footer />
        </>
    )
}