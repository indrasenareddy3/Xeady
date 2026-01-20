import { Stack, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import DE2 from 'src/assets/data/Images2/DE2.jpg';
import DE1 from 'src/assets/data/Images2/DE1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import DataFaqs from "./DataFaqs";
import EngHero from "../../DataEng Components/EngHero";
import WebServices from "../../Web Components/WebServices";
import Engprocess from "../../DataEng Components/Engprocess";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";



export default function DataEngineeringView() {

    const DataServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Data Cleansing",
            role: "Utilize our Data Cleaning solution to revitalize your data ecology. We guarantee flawless data integrity, enabling knowledgeable decisions and releasing the full potential of your data, from error detection to duplication eradication.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Data Migration",
            role: "Use our Data Migration solution to move your data assets seamlessly. We guarantee secure, effective transfer, reducing downtime and optimizing performance, from legacy systems to contemporary platforms. Put your trust in us for your data journey.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "ETL & ELT Jobs",
            role: "ETL & ELT Jobs service might help you streamline data processing. Make quick and effective changes to your data, from extraction to loading. Add dependable, automated procedures to your analytics that are customized to meet your business's requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Data Pipeline",
            role: "We guarantee smooth data flow from source to destination by creating seamless pathways for your data journey with our Data Pipeline solution. Use organized pipelines to your advantage to analyze data efficiently and produce insights that are useful.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Data Ingestion",
            role: "With the help of our data intake solution, streamline data acquisition. We simplify the process, guaranteeing quick, reliable data delivery for well-informed decision-making and improved analytics, from a variety of sources to your preferred storage.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Data Modeling",
            role: "Our Data Modeling solution can help you unleash the power of your data. Our team creates strong data models that are customized to meet your company's requirements, from conception to execution. This helps you make well-informed decisions and insightful calculations.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Data Visualization",
            role: "Our data visualization solution can help you turn your data into insightful and captivating visuals. Our visual storytelling skills enable well-informed decisions and propel corporate success, even with intricate datasets and user-friendly interfaces.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Cloud Data Solutions",
            role: "Using our Cloud Data Solutions solution, you may improve your data infrastructure. Utilize cloud platforms' scalability and flexibility to maximize processing, storage, and analytics while maintaining flexibility and creativity in your data strategy.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Real-time Data Processing",
            role: "Real-time data processing will help you make better decisions. Our solution guarantees immediate insights from data streams, facilitating quick decisions and competitive advantages in the fast-paced corporate environment of today.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Data Modernization",
            role: "Use data modernization to breathe new life into your data ecosystem. For increased agility, efficiency, and competitiveness in the digital age, our service modernizes outdated systems, applies cutting-edge technologies, and streamlines procedures.",
            ratingNumber: "Learn more",
        },


    ]

    const Cloudposts = [{
        id: 1,
        title: "Manufacturing Process Optimization",
        description: "Utilizing IoT sensors and machine learning techniques, we deployed a Data Engineering solution to digitize and automate the monitoring of manufacturing processes. To gather real-time sensor data from manufacturing equipment and feed it into a centralized Data Lake for analysis, we created and implemented a data intake pipeline. To find quality problems and foresee equipment failures in advance, advanced analytics and anomaly detection techniques were used.",
        coverUrl: DE1,

    },
    {
        id: 2,
        title: "E-Commerce Optimization ",
        description: "We started a large-scale Data Engineering project with the goal of combining data from many sources into a single Data Lake. Customer feedback from social media platforms, website analytics from web servers, transactional data from the sales database, and CRM data from customer support interactions were all extracted in this process. To harmonize and enrich the data for analysis, we created and executed ETL (Extract, Transform, Load) procedures.",
        coverUrl: DE2,

    },
    {
        id: 3,
        title: "Healthcare Analytics Platform",
        description: "To centralize and combine data from medical devices, billing systems, administrative databases, and electronic health records (EHR), we started a data engineering project. We integrated real-time analytics capabilities and data input pipelines to create a scalable Data Lake architecture that was hosted on a cloud platform. In order to maintain HIPAA compliance and protect patient privacy, this required working in conjunction with healthcare providers.",
        coverUrl: "https://img.freepik.com/free-vector/male-female-medics-examining-scientific-data_1262-19799.jpg?t=st=1718974781~exp=1718978381~hmac=6da3722aae9338a382776d1bc4f927652950c29c95d9aa7ff1797350697d005b&w=1060",

    },
    {
        id: 4,
        title: "Financial Risk Management",
        description: "In order to combine and evaluate data from several sources, such as market data feeds, financial statements, economic indicators, and social media sentiment research, we developed a thorough data engineering system. Using scalable data intake pipelines and cutting-edge analytics tools, we created and implemented a cloud-based Data Lake architecture. A proactive approach to risk management and portfolio optimization was made possible by the training of machine learning models to recognize patterns, correlations, and risk variables in real-time market data.",
        coverUrl: "https://img.freepik.com/free-vector/risk-management-concept-illustration_114360-7037.jpg?t=st=1718974817~exp=1718978417~hmac=ac170fab5c9c3183f85c03ee6bfd0ec3e86656386756bb81407cd7190b98869e&w=740",

    },

    ]


    const DataIcons = [
        {
            id: 1,
            icon: "https://cdn-icons-png.flaticon.com/128/6512/6512351.png",
            name: "Geospatial",

        },
        {
            id: 2,
            icon: "https://cdn-icons-png.flaticon.com/128/3186/3186767.png",
            name: "eCommerce",

        },
        {
            id: 3,
            icon: "https://cdn-icons-png.flaticon.com/128/9018/9018922.png",
            name: "Retail",

        },
        {
            id: 4,
            icon: "https://cdn-icons-png.flaticon.com/128/36/36447.png",
            name: "Energy",

        },
        // {
        //     id: 5,
        //     icon: "https://cdn-icons-png.flaticon.com/128/562/562678.png",
        //     name: "Gaming",

        // },
        // {
        //     id: 6,
        //     icon: "https://cdn-icons-png.flaticon.com/128/1349/1349937.png",
        //     name: "FinTech",

        // },


    ]


    return (
        <>
            <Header />
            <EngHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                Data Engineering Services
            </Typography><br />
            <WebServices teachers={DataServe} />
            <Engprocess />
            <DataFaqs />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Stack spacing={2} sx={{ textAlign: "center", marginTop: "5rem" }}>
                <Typography variant="h2">
                    Industries We Serve
                </Typography>

                <CategoryHotNew categories={DataIcons} />
            </Stack>
            <MarketingFeaturedPosts posts={Cloudposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />


        </>
    )
}