import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import HyFaqs from "./HyFaqs";
import HySection from "./HySection";
import WhyRe from "../../Retail Components/WhyRe";
import HyDevelop from "../Mobile Components/HyDevelop";
import CrossPlat from "../Mobile Components/CrossPlat";
import HybridHero from "../Mobile Components/HybridHero";
import WebServices from "../../Web Components/WebServices";
import Nprocess from "../FullStack Components View/Nprocess";

export default function HybridView() {

    const HServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Hybrid App Development",
            role: "Discover the world of developing unique hybrid apps with our knowledgeable staff. With frameworks like React Native, Ionic, Xamarin, or Flutter, we specialize in creating custom apps that guarantee peak performance and flawless cross-platform interoperability.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Enterprise Hybrid App Development",
            role: "Boost your company's productivity with our talented developers' cutting-edge hybrid app solutions. We create feature-rich, scalable, and secure applications that are suited to your company's demands by utilizing frameworks like Xamarin, Flutter, Ionic, and React Native.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Hybrid E-commerce Development",
            role: "Our expertise in developing hybrid apps can help you to improve your online presence. Our team specializes in leveraging frameworks such as React Native, Ionic, Xamarin, or Flutter to create smooth and captivating shopping experiences that guarantee optimal performance across platforms.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Hybrid App UI/UX design",
            role: "Improve the user experience of your hybrid app with our professional UI/UX design services. Using frameworks like React Native, Ionic, Xamarin, or Flutter, our team works directly with developers to design user-friendly, visually appealing interfaces that guarantee optimal engagement and effortless navigation.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Hybrid App Testing and Quality Assurance",
            role: "Utilize our thorough testing and quality assurance services to guarantee the dependability and functionality of your hybrid application. Using frameworks such as React Native, Ionic, Xamarin, or Flutter, our knowledgeable QA team carefully tests apps, finding and fixing bugs to provide a faultless user experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hybrid app Support & Maintenance",
            role: "To ensure the durability and optimal functionality of your hybrid application, rely on our dedicated support and maintenance services. Our knowledgeable team provides prompt updates, bug fixes, and optimizations for apps made with frameworks such as React Native, Ionic, Xamarin, or Flutter in order to guarantee perfect functionality and client satisfaction.",
            ratingNumber: "Learn more",
        }

    ]


    return (
        <>
            <Header />
            <HybridHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <HySection />
            <CrossPlat />
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Hire Hybrid App Developers for
                    Custom Solutions
                </Typography>


            </Stack><br />
            <WebServices teachers={HServe} /><br /><br /><br />
            <HyDevelop />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Nprocess />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Hybrid Developers from Us</Typography>
            </Container>
            <WhyRe />
            <HyFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}