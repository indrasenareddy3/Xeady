import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import DR2 from 'src/assets/data/Images2/DR2.jpg';
import DR3 from 'src/assets/data/Images2/DR3.jpg';
import DR1 from 'src/assets/data/Images2/DR1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import DruFaqs from "./DruFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import DrupHero from "../CMS Sec Components/DrupHero";
import WebServices from "../../Web Components/WebServices";
import Drupalprocess from "../CMS Sec Components/Drupalprocess";


export default function DrupalView() {

    const DServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Drupal Web Development",
            role: "Our Drupal experts are skilled in developing unique websites, utilizing Drupal's capabilities to build reliable, expandable solutions that meet your requirements and guarantee outstanding user experience and performance.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Drupal Staff Augmentation",
            role: "In order to add experience and support to your team, our Drupal developers can be effectively added to as members of your team. With our committed experts, you can scale your Drupal projects with ease.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Drupal Integration",
            role: "Using Drupal's ability to link with external systems, our Drupal experts specialize in seamless integration, guaranteeing improved functionality and smooth data flow for your online projects.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Drupal e-Commerce Development",
            role: "Utilizing Drupal Commerce, our skilled Drupal developers can create personalized, expandable online storefronts. Our solutions are customized and range from managing product catalogs to securely processing payments.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Drupal Migration",
            role: "We can migrate your website to Drupal with minimal disturbance thanks to the expertise of our Drupal engineers in migration. We guarantee an easy and quick transfer process, from data integrity to content migration.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Drupal Maintenance & Support",
            role: "In order to keep your website safe, current, and performance-optimized, our Drupal developers provide thorough maintenance and support services. Rely on us to maintain the efficiency and seamless operation of your Drupal website.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Drupal Consulting",
            role: "Providing strategic insights and direction to maximize your Drupal projects, our Drupal experts offer professional consulting services. Trust us to make the most out of your Drupal website, from conception to completion.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Drupal Module Development",
            role: "Module development is our area of expertise as Drupal developers, and we provide unique solutions to increase Drupal's capabilities. We precisely customize modules to match your project's requirements, whether they involve intricate interconnections or distinctive features.",
            ratingNumber: "Learn more",
        }


    ]

    const Dposts = [{
        id: 1,
        title: "Digital Agency Revamp",
        description: "The company was able to construct a website that was specifically designed for them by using specialized Drupal developers. In order to manage content, authenticate users, and integrate Drupal with other technologies seamlessly, the developers built additional functionalities. Upon completion, a cutting-edge, high-converting website was created that enhanced user engagement and raised client conversion rates dramatically.",
        coverUrl: DR1,

    },
    {
        id: 2,
        title: " Government Agency Website Upgrade",
        description: "The agency used Drupal's robust content management features to redesign its website by employing professional Drupal developers. The developers enhanced the user experience across devices and ensured compliance with accessibility rules by implementing bespoke modules and themes. The outcome was an easily navigable website that made information and services available to stakeholders and citizens alike.",
        coverUrl: DR2,

    },
    {
        id: 3,
        title: "Nonprofit Organization Community Platform",
        description: "The charity group took advantage of Drupal's adaptable design to create a unique community platform by recruiting professional Drupal developers. Along with integrations with contribution and event management systems, the developers added social networking elements and user-generated content possibilities. Consequently, a thriving virtual community was established that promoted cooperation, involvement, and endorsement of the group's objectives.",
        coverUrl: DR3,

    },

    ]

    return (
        <>
            <Header />
            <DrupHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Drupal Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={DServe} />
            <Drupalprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Drupal Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Dposts} />
            <DruFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}