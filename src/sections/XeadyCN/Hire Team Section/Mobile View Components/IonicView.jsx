import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import ION2 from 'src/assets/data/Images2/ION2.jpg';
import ION1 from 'src/assets/data/Images2/ION1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import IonFaqs from "./IonFaqs";
import IoHero from "../Mobile Components/IoHero";
import WhyRe from "../../Retail Components/WhyRe";
import Iprocess from "../Mobile Components/Iprocess";
import WebServices from "../../Web Components/WebServices";


export default function IonicView() {
    const IServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Ionic App Development",
            role: "Our Ionic developers are experts at developing custom apps, making use of the Ionic framework's capabilities to produce feature-rich, high-performing apps that are suited to your particular user base and business needs.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Ionic eCommerce App Development",
            role: "Make use of the eCommerce app development experience of our Ionic developers. We use the Ionic framework to create dynamic, feature-rich applications that will improve your online store's user experience, provide secure transactions, and integrate seamlessly.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Ionic Testing Services",
            role: "Assuring the dependability and efficiency of your apps, our Ionic developers are experts at testing services. Across platforms, we ensure flawless performance and the best possible user experience through thorough testing procedures and equipment.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Ionic App UI/UX Design",
            role: "In order to create aesthetically pleasing and user-friendly interfaces, our Ionic developers specialize in UI/UX design. We make sure your app has a smooth user experience, interesting interactions, and seamless navigation by utilizing Ionic's capabilities.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Ionic Migration Services",
            role: "With their professional migration services, our Ionic engineers can smoothly move your project to the Ionic framework. Our methodical planning and implementation guarantee a seamless transition, maintaining features, and optimizing efficiency for your program.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Ionic App Support & Maintenance",
            role: "We guarantee that your app stays secure, current, and optimized with our all-inclusive support and maintenance services for Ionic apps. In accordance with your requirements, we provide frequent updates, bug repairs, and performance improvements.",
            ratingNumber: "Learn more",
        },

    ]

    const Iposts = [{
        id: 1,
        title: "Field Service Management Solution",
        description: "Our Ionic developers produced a cross-platform application that included GPS tracking, job scheduling, and digital documentation capabilities. This allowed technicians to effectively manage their workloads, which boosted customer satisfaction and response times for the service provider.",
        coverUrl: ION1,

    },
    {
        id: 2,
        title: "Retail Store Mobile Integration",
        description: "Our team created a hybrid app with features including mobile loyalty cards, tailored product recommendations, and in-store navigation for the retail chain. Through focused promotions, this software improves foot traffic to the stores and sales.",
        coverUrl: ION2,

    },

    ]



    return (
        <>
            <Header />
            <IoHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Ionic Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={IServe} />
            <Iprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Ionic Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Iposts} />
            <IonFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}