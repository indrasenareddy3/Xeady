import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import WooFaqs from "./WooFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WooHero from "../Ecommerce Sec Components/WooHero";
import WebServices from "../../Web Components/WebServices";
import Wooprocess from "../Ecommerce Sec Components/Wooprocess";

export default function WooView() {

    const WooServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "WooCommerce Website Customization",
            role: "Makeover your online store with our knowledge of customizing WooCommerce websites. Our experts personalize every element to match your brand, improve functionality, and produce a flawless online shopping experience that encourages purchases.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "WooCommerce Migration",
            role: "Make sure your move to WooCommerce goes smoothly by using our migration experience. Our developers take care of everything, including functionality preservation and data transfer, to make sure your store functions properly on the new platform.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "WooCommerce Maintenance & Support",
            role: "For a faultless online business, rely on our WooCommerce maintenance and support skills. To guarantee continuous, ideal performance, our developers offer fast problem solving, performance optimization, and frequent upgrades.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "WooCommerce API Integration",
            role: "Enhance the functionality of your store by utilizing our experience with WooCommerce API integration. For the best possible e-commerce experience, our developers facilitate the seamless integration of external services, improve workflows, and guarantee uninterrupted data flow.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "WooCommerce Theme & Design",
            role: "Use our WooCommerce theme and design knowledge to improve the aesthetic appeal of your store. Our developers create gorgeous, brand-specific responsive designs that guarantee a fun and easy-to-use shopping experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hire WooCommerce Developers",
            role: "Our WooCommerce developer's experience can help you achieve your e-commerce goals. Our developers create customized solutions that improve your store's functioning and spur company growth, from theme customization to performance optimization.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WooCommerce Plugin Development",
            role: "Utilize our expertise in plugin development to unlock endless possibilities for your WooCommerce store. To improve your online business's performance, our developers design custom solutions that increase functionality and streamline procedures.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WooCommerce Payment Gateway Integration",
            role: "With our knowledge of WooCommerce payment gateway integration, enjoy smooth transactions. Secure payment gateways are seamlessly integrated by our developers, guaranteeing seamless transactions and giving clients a hassle-free buying experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "WooCommerce Consulting",
            role: "To maximize your e-commerce strategy, take use of our WooCommerce consulting experience. To help you achieve success and optimize the potential of your WooCommerce store, our developers offer customized advice, strategic insights, and practical solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "PSD to WooCommerce Conversion",
            role: "You may transform your designs into responsive, dynamic WooCommerce stores with the aid of our PSD to WooCommerce conversion expertise. Our experts meticulously transform PSD files into feature-rich, pixel-perfect online stores, guaranteeing faultless performance and stunning looks.",
            ratingNumber: "Learn more",
        },




    ]

    return (
        <>
            <Header />
            <WooHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our WooCommerce Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={WooServe} />
            <Wooprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire WooCommerce Developers from Us</Typography>
            </Container>
            <WhyRe />
            <WooFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}