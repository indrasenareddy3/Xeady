import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import DA1 from 'src/assets/data/Images2/DA1.jpg';
import DA3 from 'src/assets/data/Images2/DA3.jpg';
import DA2 from 'src/assets/data/Images2/DA2.jpg';
import DA4 from 'src/assets/data/Images2/DA4.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import WeServe from "../../Data Components/WeServe";
import DataFaqs from "../../Data Components/DataFaqs";
import Discuss from "../../Engage Components/Discuss";
import DataHero from "../../Data Components/DataHero";
import ABenefits from "../../Data Components/ABenefits";
import WebServices from "../../Web Components/WebServices";
import DataProcess from "../../Data Components/DataProcess";



export default function DAview() {
    const DataServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Data Science",
            role: "Use cutting-edge statistical methods and algorithms to analyze large, diverse information to draw conclusions that may be put into practice, forecast results, and guide decision-making.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Data Visualization",
            role: "Enabling stakeholders to swiftly get insights and confidently make data-driven decisions by transforming unstructured data into visually appealing and comprehensible models.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Data Management",
            role: "Ensuring the data's accessibility, dependability, and integrity at every stage of its lifecycle from collection and storage to retrieval and application to promote corporate productivity and well-informed decision-making.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Data Warehousing",
            role: "Creating and putting into practice centralized repositories to handle, store, and arrange enormous amounts of both organized and unstructured data, facilitating effective data analysis and retrieval for strategic decision-making.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Data Migration",
            role: "Ensuring data security, consistency, and integrity while transferring data between different platforms or systems to ease transitions and maximize data use throughout the company.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Data Security and Compliance",
            role: "Data security and compliance are given top priority in our data analytics services and solutions. In order to build our clients' trust and dependability, we provide strong security measures to safeguard confidential data and guarantee compliance with legal requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Data Democratization",
            role: "We support Data Democratization by providing all users with useful insights through our Data Analytics Services & Solutions. We encourage cooperation and well-informed decision-making between businesses by providing user-friendly tools and procedures.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Data Monetization",
            role: "We can help you get the most value out of your data assets with our exceptional data monetization services and solutions for data analytics. We facilitate prospects for revenue generating and corporate growth through creative methods and technologies.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Consultation Services",
            role: "We offer Consultation Services as part of our Data Analytics Services & Solutions, which offer professional advice specific to the requirements of your company. We enable you to achieve data-driven success by providing assistance with strategy creation and implementation.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Big Data & Data Lakes",
            role: "Big Data and data lakes are our areas of expertise for data analytics services and solutions. We leverage extensive data resources, classifying, and evaluating them to get practical insights that promote wise decision-making and company expansion.",
            ratingNumber: "Learn more",
        },

    ]

    const DAposts = [{
        id: 1,
        title: "Customer Segmentation and Targeting",
        description: "We used cluster analysis techniques for a marketing firm customer who wanted to increase the effectiveness of their campaigns. In order to do this, unsupervised machine learning was used to segment the consumer base according to a variety of criteria, including purchase patterns and demographics. We created customized marketing campaigns with these information, one for each customer segment. The client benefited from greater cross-sell and upsell opportunities, better customer retention, and higher campaign response rates as a result.",
        coverUrl: DA1,

    },
    {
        id: 2,
        title: "Predictive Maintenance in Manufacturing ",
        description: "Using sensor data and maintenance history, we developed a predictive maintenance solution for the manufacturing facility. We developed predictive models to foresee equipment failures by using anomaly detection and time-series analysis approaches. These models made proactive maintenance scheduling possible, which saved maintenance costs, extended equipment lifespan, and decreased downtime.",
        coverUrl: DA2,

    },
    {
        id: 3,
        title: "Financial Fraud Detection",
        description: "We put in place a machine learning-based fraud detection system to fight fraud for the financial institution. In real time, this system looked at transactional data to identify suspicious transactions and patterns. We minimized false positives while achieving high accuracy in identifying fraudulent activities by utilizing advanced fraud detection algorithms and feature engineering. Significant reductions in fraud losses and improved regulatory compliance resulted from the approach.",
        coverUrl: DA3,

    },
    {
        id: 4,
        title: "Retail Analytics Optimization",
        description: "We used predictive analytics models to help the client meet their goals of improving inventory control and sales performance. Using seasonality and promotions as well as past sales data, these models—powered by machine learning algorithms—analyzed external variables. Our models allowed us to automatically alter stock levels and reorder points by interacting with the client's inventory management system. Reduction of surplus inventory, minimization of stockouts, and a noticeable rise in sales revenue were the outcomes of this strategy.",
        coverUrl: DA4,

    },


    ]


    return (

        <>
            <Header />
            <DataHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: 'center', marginTop: "4rem" }}>
                Data Analytics Services & Solutions
            </Typography><br />
            <WebServices teachers={DataServe} />
            <DataProcess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <ABenefits />
            <DataFaqs />
            <WeServe />
            <Discuss /><br /><br /><br /><br />
            <MarketingFeaturedPosts posts={DAposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}