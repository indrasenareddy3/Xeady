import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import SnowHero from "./SnowHero";
import Snowprocess from "./Snowprocess";
import SnowBenefits from "./SnowBenefits";
import WebServices from "../../Web Components/WebServices";

export default function SnowView() {

    const DServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Snowflake Data Architecture Development",
            role: "To ensure scalable, effective, and secure data solutions that are customized to your business's demands while optimizing performance and cost-effectiveness, our certified Snowflake developers can provide solid data architecture development.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Snowflake ETL Data Pipeline",
            role: "In order to satisfy your business's demands for performance and scalability, our certified Snowflake developers can provide effective ETL data pipelines that guarantee flawless data integration, transformation, and loading.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Snowflake AI/ML Enablement",
            role: "Our certified Snowflake developers can provide AI/ML enablement, incorporating machine learning and advanced analytics into your data workflows to produce insightful analyses and informed decisions based on data.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Snowflake Data Migration",
            role: "Our skilled Snowflake developers can provide smooth data migration services that guarantee a safe and effective transfer of your data to Snowflake's platform while reducing downtime and preserving data integrity.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Data Analytics in Snowflake",
            role: "Utilizing Snowflake's platform to analyze huge datasets, extract useful insights, and promote well-informed decision-making for your company, our certified Snowflake developers can provide complete data analytics solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Snowflake Data Security",
            role: "We can guarantee the confidentiality, integrity, and availability of your data by implementing role-based access control, end-to-end encryption, and data masking through the work of our certified Snowflake developers.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Snowflake Optimizations",
            role: "We can optimize your Snowflake system for improved performance, scalability, and cost-effectiveness with the help of our qualified Snowflake developers. This will guarantee that your data operations are efficient and successful.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Snowflake Best Practices",
            role: "To optimize the efficacy and efficiency of your Snowflake environment, our certified Snowflake developers can provide best practices services by putting into practice cutting-edge techniques for data modeling, query optimization, security, and governance.",
            ratingNumber: "Learn more",
        }


    ]

    const Snowposts = [{
        id: 1,
        title: "Retail Transaction Analysis ",
        description: "A retail business struggled to maintain its massive volumes of transaction data current while managing it. Snowflake's role-based access, configurable compute power, and backup features were created to address these issues. With safe data access and 90-day backups, this allowed the customer to monitor sales, seasonal trends, rewards, and rebate programs in an effective manner.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 2,
        title: "Making Healthcare Analytics",
        description: "For trend research, healthcare companies require enormous volumes of data from multiple sources in order to discover illnesses, habits, and environmental factors. The JDBC adapter, data views, stored procedures, datalake reads, and other aspects of Snowflake helped to overcome these difficulties. The platform has the ability to read data from an Amazon S3 datalake, convert different data formats into one format, make semi-formatted tables for JSON and XML data, and establish direct connections with third-party applications such as Tableau for citizen analysts.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 3,
        title: "Fueling Machine Learning",
        description: "Using trading data, news, legislative data, and historical stock data, a fictitious application sought to develop an intelligent stock market forecast system. The difficulties in manually gathering and curating data, ongoing retraining, maintaining high performance, and increasing user access were addressed by Snowflake's features, which included user-defined functions, a multi-cluster warehouse, and monetization.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },

    ]



    return (
        <>
            <Header />
            <SnowHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>

                    <Typography variant="h2">
                        Our Certified Snowflake Developers
                        Can Deliver Services Like
                    </Typography>


                </Stack>
            </Container ><br />
            <WebServices teachers={DServe} />
            <Snowprocess />
            <SnowBenefits />
            {/* <Price plans={_pricingMarketing2} /> */}
            <MarketingFeaturedPosts posts={Snowposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}