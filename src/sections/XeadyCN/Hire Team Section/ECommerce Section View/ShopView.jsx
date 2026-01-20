import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import SH1 from 'src/assets/data/Images2/SH1.jpg';
import SH2 from 'src/assets/data/Images2/SH2.jpg';
import SH3 from 'src/assets/data/Images2/SH3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import ShopFaqs from "./ShopFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import ShopHero from "../Ecommerce Sec Components/ShopHero";
import ShopProcess from "../Ecommerce Sec Components/ShopProcess";

export default function ShopView() {
    const ShopServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Shopify Mobile Store Development",
            role: "Take advantage of our skilled developers' flawless Shopify mobile store development. We specialize in creating mobile commerce solutions that strengthen your brand and increase revenue, from UI/UX design that is simple to strong backend connectivity.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Shopify Integration",
            role: "Use our Shopify developers' flawless connectivity to your advantage. We are experts at integrating a variety of solutions, from third-party apps to custom APIs, making sure your Shopify store runs smoothly and effectively.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Shopify Migration",
            role: "For a seamless migration, put your trust in our Shopify developers. Our team ensures data integrity, functionality, and a smooth transition for your business by carefully planning and executing the transfer of your current store to Shopify.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Shopify Theme Design & Customization",
            role: "Our professional theme design and customization services can help you realize the full potential of your Shopify store. Our developers provide customized solutions that engage and convert visitors, ranging from eye-catching visual layouts to customized functionalities.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Shopify QA & Testing",
            role: "For extensive quality assurance and testing services, rely on our Shopify developers. We painstakingly make sure your Shopify store satisfies the highest standards of quality and customer experience, from functionality tests to performance optimization.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Shopify Consulting & Support",
            role: "Use the experience of our Shopify developers to receive specialized advice and assistance. From technical problems to strategic advice, we offer individualized support to maximize the operation of your Shopify site and promote long-term growth.",
            ratingNumber: "Learn more",
        },



    ]

    const Sposts = [{
        id: 1,
        title: "E-commerce Expansion Success",
        description: "The shop totally revamped its online store by recruiting a group of skilled Shopify developers. To fully grasp the client's unique needs and corporate objectives, the developers collaborated closely with them. They put into practice a specially created Shopify theme, enhanced the user experience on product pages, and added cutting-edge features like multi-channel selling capacity, tailored marketing tools, and product suggestion engines.",
        coverUrl: SH1,

    },
    {
        id: 2,
        title: "Optimizing Performance and User Experience",
        description: "The Shopify store owner was able to resolve the underlying performance concerns by hiring skilled developers. The Shopify store's codebase underwent a thorough assessment by the developers, who found opportunities for enhancement and optimization. To improve the speed and functionality of the website, they put best practices for code optimization, picture compression, and server configuration into effect. They also revamped the user interface to enhance navigation, streamline the checkout procedure, and facilitate product discovery for clients.",
        coverUrl: SH2,

    },
    {
        id: 3,
        title: "Migration and Platform Upgrade",
        description: "Skilled Shopify developers made an e-commerce company's platform conversion easy. They employed automated tools, evaluated data architectures, and painstakingly prepared the procedure to move important data to Shopify. In order to complement the client's logo, they also altered the store's appearance.",
        coverUrl: SH3,

    },

    ]

    return (
        <>
            <Header />
            <ShopHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Shopify Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={ShopServe} />
            <ShopProcess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Shopify Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Sposts} />
            <ShopFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>

    )
}