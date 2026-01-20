import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import PH2 from 'src/assets/data/Images2/PH2.jpg';
import PH3 from 'src/assets/data/Images2/PH3.jpg';
import PH1 from 'src/assets/data/Images2/PH1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Phpfaqs from "./Phpfaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import PhpHero from "../Backend Section Components/PhpHero";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";
import PhpProcess from "../Backend Section Components/PhpProcess";



export default function PhpView() {

    const phpServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom PHP App Development",
            role: "Personalized PHP application development based on your requirements. High-performance, safe, and scalable web applications are expertly created by our PHP experts. Use our experience to develop creative solutions that can advance your company.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Web Services & API Development",
            role: "With the experience in Web Services & API Development of our PHP Developer, you may unlock smooth connectivity and functionality. You can rely on us to provide reliable solutions, such as RESTful APIs and SOAP services, that enable your apps to seamlessly interact and communicate with one another.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "PHP Maintenance & Support",
            role: "Make sure your PHP-based apps run well by using our PHP Maintenance & Support services. For continuous performance and peace of mind, our committed PHP developers provide proactive monitoring, timely upgrades, and skilled troubleshooting to keep your systems operating at peak efficiency.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "PHP Website Development",
            role: "Use our PHP website development services to improve your online visibility. Our talented PHP developers specialize in creating dynamic, approachable websites that are customized to meet your specific requirements. You can rely on us to realize your ideas for everything from sophisticated corporate websites to powerful e-commerce systems.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Cloud Solutions",
            role: "Take use of our PHP developer's expertise in cloud solutions to fully experience the potential of cloud computing. We utilize the flexibility of PHP to maximize scalability, performance, and cost-effectiveness for your company in the cloud environment, whether we're moving your current apps or creating cloud-native solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "PHP Consulting",
            role: "Our PHP consulting services can help you confidently navigate the complexity of PHP programming. For your PHP projects to be as successful as possible at every step of the way, our seasoned PHP developers provide professional advice, strategic insights, and customized solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Migration",
            role: "In order to ensure data integrity, functionality preservation, and improved performance for optimal business operations, our PHP engineers specialize in migration services, which involve smoothly transferring legacy systems to contemporary PHP settings.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "PHP eCommerce Development",
            role: "Utilizing the flexibility of the PHP programming language, our eCommerce developers craft feature-rich, scalable, and resilient online stores that meet the demands of our clients while guaranteeing flawless transactions and captivating user experiences.",
            ratingNumber: "Learn more",
        },



    ]
    const phpposts = [{
        id: 1,
        title: "Custom Web Application Development",
        description: "Utilizing Laravel, the business employed PHP engineers with experience in e-commerce. They ensured the platform's competitiveness by closely collaborating to understand project demands and market developments. They increased sales by developing an easy-to-use e-commerce platform with dynamic listings, secure payments, and customized features by utilizing agile development techniques.",
        coverUrl: PH1,

    },
    {
        id: 2,
        title: "Content Management System (CMS) Enhancement",
        description: "WordPress and Drupal platform-specific PHP developers with CMS development experience were hired by the company. After closely collaborating with the media company's staff to understand their objectives, they carried out an audit of the current CMS and updated it with greater social media integration, SEO, responsive design, and organization.",
        coverUrl: PH2,

    },
    {
        id: 3,
        title: "E-commerce Platform Development",
        description: "The organization employed PHP developers with e-commerce expertise, Laravel proficiency, and knowledge of payment systems and user authentication. Working together, they were able to comprehend project requirements and market trends and apply agile development techniques to create a user-friendly platform that enhanced sales through safe payment processing and customized features.",
        coverUrl: PH3,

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


    return (
        <>
            <Header />
            <PhpHero />
            {/* <CareerOurClients brands={_brandsColor} /><br /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our PHP Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={phpServe} /><br />
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "3rem", marginBottom: "-5rem" }}>
                We Work With Several PHP Frameworks
            </Typography><br />
            <CategoryHotNew categories={Cards} />
            {/* <Price plans={_pricingMarketing2} /> */}
            <PhpProcess />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated PHP Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={phpposts} />
            <Phpfaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}