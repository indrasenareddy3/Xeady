import { Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import DigiHero from "../Digi Components/DigiHero";
import DigiFaqs from "../Digi Components/DigiFaqs";
import Discuss from "../../Engage Components/Discuss";
import DigiProcess from "../Digi Components/DigiProcess";
import WebServices from "../../Web Components/WebServices";



export default function DigiTransformView() {

    const DigiServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2488/2488272.png",
            name: " AR/ VR",
            role: "Immersion technologies that combine virtual and real-world environments can revolutionize customer experiences and training programs, leading to increased learning and engagement.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1349/1349937.png",
            name: "Blockchain",
            role: "Use decentralized ledger technology to transform data quality, security, and transparency across industries, facilitating safe transactions and efficient workflows.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1311/1311171.png",
            name: "Product Engineering",
            role: "With personalized product development solutions made to fit your specific company requirements and market demands, you can speed up innovation and time-to-market.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4529/4529217.png",
            name: "Enterprise Mobility",
            role: "Real-time data insights and actionable analytics may be obtained through enterprise mobility solutions and IoT-enabled devices, which can empower your staff and optimize operations.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2808/2808516.png",
            name: "IoT",
            role: "IoT-enabled gadgets and enterprise mobility solutions, which provide real-time data insights and actionable intelligence, may empower your workers and optimize operations.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5062/5062501.png",
            name: "Cloud Engineering",
            role: "Use cloud computing's potential to extend your infrastructure, improve cost-effectiveness, and boost agility while maintaining high security and performance levels.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10644/10644631.png",
            name: "AI/ML",
            role: "Make use of AI and machine learning algorithms to streamline workflows, obtain practical insights, and improve decision-making throughout your company.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/12663/12663367.png",
            name: "Data Engineering",
            role: "Utilize cutting-edge data engineering solutions, such as data integration, warehousing, and analytics, to realise the full potential of your data and spur innovation and business expansion.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/993/993762.png",
            name: "Data Analytics",
            role: "Using sophisticated analytics techniques such as sentiment analysis, predictive modeling, and trend forecasting, you may extract actionable insights from your data to support strategic goals and well-informed decision-making.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/7889/7889802.png",
            name: "Design Studio",
            role: "Using cutting-edge technologies like blockchain, AR/VR, and machine learning, our Design Studio provides digital transformation services that facilitate smooth user experiences and promote corporate expansion.",
            ratingNumber: "Learn more",
        },

    ]

    return (

        <>
            <Header />
            <DigiHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                    Digital Transformation Services
                </Typography>
            </Container><br />
            <WebServices teachers={DigiServe} />
            <DigiProcess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <DigiFaqs />
            <Discuss />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}