import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import W2 from 'src/assets/data/Images2/W2.jpg';
import W3 from 'src/assets/data/Images2/W3.jpg';
import W1 from 'src/assets/data/Images2/W1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import WordFaqs from "./WordFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WordHero from "../CMS Sec Components/WordHero";
import WebServices from "../../Web Components/WebServices";
import Wordprocess from "../CMS Sec Components/Wordprocess";

export default function WordpressView() {

    const WordServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom WordPress Web Development",
            role: "Our WordPress developers are experts in creating custom websites. We provide specialized solutions that improve user experience, functionality, and performance so your website may fulfill specific business requirements and get noticed online.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "WordPress Support & Maintenance",
            role: "Our WordPress developers offer thorough upkeep and support to keep your site safe, current, and performance-optimized so you can concentrate on running your business rather than worrying about technical issues.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "WordPress Theme Development",
            role: "The creation of unique, responsive themes that capture your brand identity and offer a captivating user experience is a specialty of our WordPress developers, who guarantee that your website will look and perform flawlessly.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "API Development for WordPress",
            role: "Because of their expertise in API creation, our WordPress developers can integrate your site with third-party services seamlessly, improve its functionality, and give users an engaging, dynamic experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "WordPress Consulting & Analysis",
            role: "In order to maximize the functionality, user experience, and general efficacy of your website and guarantee that your digital objectives are effectively achieved, our WordPress developers provide professional advice and analysis.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Enterprise WordPress Development",
            role: "We offer dependable, scalable solutions that are customized to meet intricate business requirements. Our WordPress developers are experts in enterprise-level development, guaranteeing optimal performance, security, and a smooth interface with your current systems.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WordPress Website Migration",
            role: "The proficient management of website migrations by our WordPress experts guarantees a seamless and secure transfer with minimal downtime, protecting your data integrity and enhancing the overall performance of your site on the new platform.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Custom WordPress Plugin Development",
            role: "Custom plugin development is an area of expertise for our WordPress developers. They provide specialized solutions to fulfill certain company needs and improve functionality, guaranteeing your website will run at its best and integrate seamlessly.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WordPress Performance & Security",
            role: "Our WordPress developers have a focus on improving security protocols and performance, so your website will run as smoothly as possible while being protected from threats and weaknesses.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WooCommerce Development",
            role: "WooCommerce development is a specialty of our WordPress developers, who create custom e-commerce solutions that boost sales, improve user experience, and enable your online store to succeed in the worldwide marketplace.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Headless WordPress Development",
            role: "In order to provide adaptable, high-performing website experiences across many platforms, our WordPress developers specialize in headless WordPress development. They do this by utilizing contemporary technology to separate the front end and back end.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hire Dedicated WordPress Developers",
            role: "Our team of passionate WordPress developers provides customized solutions to meet the demands of your project. They promise to provide your WordPress projects with excellent development and ongoing support thanks to their specialized talents and dedication.",
            ratingNumber: "Learn more",
        },



    ]

    const Wposts = [{
        id: 1,
        title: "Online Presence Enhancement ",
        description: "By employing enthusiastic WordPress developers, Small Business A was able to get unique solutions to raise its online presence. The developers used SEO and mobile optimization to create a visually stunning and user-friendly WordPress website. They added features like online appointment scheduling, seamless social network integration, and product galleries with e-commerce options to boost involvement.",
        coverUrl: W1,

    },
    {
        id: 2,
        title: "Learning Management System (LMS)",
        description: "Through the use of specialized WordPress developers, Educational Institution B was able to adapt a WordPress-based learning management system to its particular requirements. Interactive courses, tests, and assignments were created by the developers by integrating plugins such as LearnDash or Tutor LMS. Additionally, they added tools to improve the learning process, like discussion boards, multimedia content support, and student progress tracking.",
        coverUrl: W2,

    },
    {
        id: 3,
        title: "Patient Management Portal",
        description: "Healthcare Clinic was able to obtain a patient management site that was specifically designed for its healthcare services by hiring specialized WordPress developers. For appointment scheduling and contact forms, the developers included plugins like as Gravity Forms and WPForms. Additionally, they put in place HIPAA-compliant data encryption, safe user authentication, and patient portal tools for monitoring and accessing medical records.",
        coverUrl: W3,

    },

    ]

    return (
        <>
            <Header />
            <WordHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Wordpress Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={WordServe} />
            <Wordprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Wordpress Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Wposts} />
            <WordFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}