import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import PY2 from 'src/assets/data/Images2/PY2.jpg';
import PY3 from 'src/assets/data/Images2/PY3.jpg';
import PY1 from 'src/assets/data/Images2/PY1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import MarketingServicesHowItWork from "src/sections/_marketing/services/marketing-services-how-it-work";

import PyFaqs from "./PyFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import PyHero from "../Backend Section Components/PyHero";
import WebServices from "../../Web Components/WebServices";
import Pyprocess from "../Backend Section Components/Pyprocess";


export default function PythonView() {

    const phpServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Python Consulting",
            role: "Use our Python developers' experience by hiring them for consultancy. To help your Python projects reach their full potential, we provide customized solutions ranging from performance optimization to architecture design.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Python E-commerce Development",
            role: "Utilize our Python developers' experience to elevate your online business. We create specialized solutions to improve user experiences and boost sales, from unique storefronts to smooth payment interfaces.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Python Back-end Development",
            role: "Our Python experts' proficiency in back-end programming can help you unleash the potential of your apps. We provide effective solutions that advance your company, from scalable designs to sophisticated APIs.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Custom Python Web Application Development",
            role: "Discover creativity and accuracy with the custom web application development experience of our Python developers. From complex features to fluid UX/UI, we provide customized solutions that transform online interactions and promote success.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Machine Learning & AI with Python",
            role: "Use our Python engineers' state-of-the-art machine learning and artificial intelligence solutions to grow your company. Our intelligent systems promote efficiency and creativity by utilizing sophisticated algorithms and frameworks.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Python App Migration",
            role: "Enjoy a smooth transfer thanks to the app migration experience of our Python developers. We guarantee a seamless transfer while maintaining functionality, data integrity, and performance from outdated systems to contemporary platforms.",
            ratingNumber: "Learn more",
        },



    ]

    const phpposts = [{
        id: 1,
        title: "Automation of Business Processes ",
        description: "Utilizing libraries like Pandas, Openpyxl, and Selenium, they created unique scripts and apps by hiring Python developers skilled in automation and scripting. Automating processes like order fulfillment, sales analysis, and inventory tracking was the creators' goal.",
        coverUrl: PY1,

    },
    {
        id: 2,
        title: "Data Analytics Platform for Financial Services",
        description: "Employing Python programmers with experience in data analysis and visualization, they used Pandas, NumPy, and Matplotlib to create a unique analytics platform. The platform featured interactive dashboards, pattern identification, and data purification.",
        coverUrl: PY2,

    },
    {
        id: 3,
        title: "Machine Learning for Predictive Maintenance",
        description: "Using past sensor data, they created predictive maintenance models by hiring Python engineers with machine learning experience. The developers trained models for failure prediction and anomaly detection using tools such as scikit-learn and TensorFlow.",
        coverUrl: PY3,

    },

    ]

    return (
        <>
            <Header />
            <PyHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Python Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={phpServe} />
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                    Your ideal choice, whether you need just Python developers or a full-cycle development team
                </Typography>
            </Container><br />
            <MarketingServicesHowItWork />
            <Pyprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Python Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={phpposts} />
            <PyFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}