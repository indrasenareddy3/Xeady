import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import MG1 from 'src/assets/data/Images2/MG1.jpg';
import MG2 from 'src/assets/data/Images2/MG2.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import MagFaqs from "./MagFaqs";
import MagSection from "./MagSection";
import WhyRe from "../../Retail Components/WhyRe";
import MagHero from "../Ecommerce Sec Components/MagHero";
import WebServices from "../../Web Components/WebServices";
import Magprocess from "../Ecommerce Sec Components/Magprocess";
import MagBenefits from "../Ecommerce Sec Components/MagBenefits";

export default function MagentoView() {

    const MagServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Magento Enterprise Development",
            role: "Our Magento developers provide stable, scalable, and feature-rich eCommerce platforms with a focus on enterprise-level solutions. Improve your company's operations with Magento Enterprise development that is specifically suited to your requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Magento Extensions",
            role: "In order to improve the operation of your store, our Magento developers are experts at developing unique extensions. With feature-rich, scalable extensions made to fit your unique business requirements, you may customize your eCommerce platform.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Magento Migration",
            role: "While protecting your data and optimizing speed, our Magento developers make sure the conversion to Magento 2 goes smoothly. Our professional Magento transfer services offer enhanced security, scalability, and additional features.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Magento Commerce Cloud",
            role: "Delivering scalable, secure, and high-performing eCommerce solutions is something our Magento developers are excellent at doing with Magento Commerce Cloud. Take advantage of cloud infrastructure to provide better user experiences, more flexibility, and smoother integrations.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Magento B2B Development",
            role: "Building strong, scalable eCommerce platforms that are customized to your company's needs, our Magento developers specialize in B2B solutions. For maximum efficiency, improve your business-to-business (B2B) operations with personalized features and smooth interfaces.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Magento Consulting",
            role: "To maximize your eCommerce strategy, our Magento consulting services offer knowledgeable advice. To achieve specialized solutions, improved performance, and strategic insights suited to your company's objectives, take advantage of our developers' experience.",
            ratingNumber: "Learn more",
        },



    ]

    const Mposts = [{
        id: 1,
        title: "E-commerce Store Expansion",
        description: "The business used our platform to find committed Magento developers. The developers fit right in with the team, collaborating closely with the customer to comprehend their needs and put unique solutions into place. The store's efficiency was streamlined, new features were added, and the user experience was improved.",
        coverUrl: MG1,

    },
    {
        id: 2,
        title: " Magento Migration and Upgrade",
        description: "Using our network, the business was able to hire committed Magento developers. In order to minimize downtime and data loss, the engineers carefully prepared the conversion process. They optimised the store's performance, made the required modifications, and moved the store to the most recent version of Magento.",
        coverUrl: MG2,

    },
    {
        id: 3,
        title: "Custom Magento Extension Development",
        description: "The marketplace used our platform to find committed Magento developers. In order to fully comprehend the client's specific requirements, the developers worked closely with them to create bespoke Magento extensions. They made sure that the integration with the current store architecture went smoothly and they offered continuous assistance.",
        coverUrl: 'https://www.etatvasoft.com/public/images/magento-main-logo-hexa.svg',

    },

    ]

    return (
        <>
            <Header />
            <MagHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Magento Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={MagServe} /><br /><br />
            <MagSection />
            <MagBenefits />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Magprocess />
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Magento Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Mposts} />
            <MagFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}