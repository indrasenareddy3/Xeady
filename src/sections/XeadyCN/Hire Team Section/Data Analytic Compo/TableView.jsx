import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import TabServe from "./TabServe";
import TableHero from "./TableHero";
import TabBenefits from "./TabBenefits";
import TableProcess from "./TableProcess";
import WebServices from "../../Web Components/WebServices";

export default function TableView() {

    const TableServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Tableau BI and Data Analytics",
            role: "We leverage Tableau BI and data analytics to provide our Tableau Development Services. We create clear visuals, carry out sophisticated analysis, and provide useful information so that your company can make well-informed decisions.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Tableau Development and Data Visualization",
            role: "Our expertise lies on creating dynamic data visualizations with Tableau Development Services. By utilizing Tableau's capabilities, we enable businesses to fully utilize their data for well-informed decision-making by creating insightful dashboards.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Tableau ETL Integration",
            role: "ETL procedures are easily integrated with Tableau by our Tableau Development Services, guaranteeing effective data extraction, transformation, and loading. We streamline processes so that companies may easily gain insightful knowledge from their data.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "End-to-end Tableau BI Services",
            role: "We provide end-to-end BI solutions with Tableau Development Services. We guarantee complete support, enabling businesses to use Tableau efficiently for well-informed decision-making, from data preparation to analytics and visualization.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Tableau Development for Mobile",
            role: "We provide mobile platform support for Tableau Development Services, creating user-friendly Tableau solutions that are tailored for small screens. To give people access to vital insights at any time, anyplace, we guarantee smooth operation and accessibility.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Tableau BI Integration",
            role: "Connecting Tableau with a variety of data sources is our specialty in our Tableau Development Services' seamless BI integration. By streamlining processes, we help organizations take full advantage of the data at their disposal for wise choices.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Custom BI Software",
            role: "Creating bespoke BI software that meets your specific requirements is our specialty at Tableau Development Services. Tableau's capabilities are utilized by us to provide user-friendly solutions that facilitate data-driven decision-making and facilitate corporate expansion.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Tableau BI Solution Enhancement",
            role: "Improving BI solutions is the main goal of our Tableau Development Services. We help businesses get the most out of their Tableau investments by streamlining data visualization, implementing advanced analytics, and optimizing Tableau deployments.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Predictions in Tableau",
            role: "Using predictive analytics is where our Tableau Development Services shine. To build predictive models and help businesses foresee trends and make data-driven, proactive decisions, we take advantage of Tableau's complex capabilities.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Migration to Tableau Cloud",
            role: "Migrating to Tableau Cloud is our area of expertise for Tableau Development Services. Our team guarantees a smooth transfer, enhancing accessibility and performance to allow your company to take advantage of cloud-based analytics for better decision-making.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Geospatial Visualizations",
            role: "We are highly skilled at creating geospatial visualizations with Tableau Development Services. We use Tableau's mapping features to provide businesses with location-based insights that enable them to make data-driven choices about their global operations.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Tableau Go-live Support",
            role: "Complete go-live support is a part of our Tableau Development Services. We make sure everything goes according to plan, take care of any problems right away, and teach your staff so they can use Tableau effectively right away.",
            ratingNumber: "Learn more",
        },


    ]

    const Tableposts = [{
        id: 1,
        title: "COVID-19 Internal Dashboards ",
        description: "Tableau developed internal dashboards to monitor the effects of COVID-19 on sales, finance, marketing, human resources, and customer service, among other company areas. The organization was able to make data-driven decisions and efficiently handle the issue thanks to the dashboards.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 2,
        title: "Human Resources Analytics",
        description: "The people analytics team at Tableau tracked worker safety and home-based work using data to guide their reaction to the COVID-19 outbreak. The group added additional information from an employee poll and enhanced its statistics with information that was readily available to the public.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 3,
        title: "Customer Support Analytics",
        description: "In order to handle COVID-specific issues, Tableau's customer service team developed a new tool that keeps track of the quantity of requests, their statuses, and the staff members that handle them. To handle inquiries, streamline the process, and improve the solutions provided, the team employed a dashboard.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },

    ]
    const TIcons = [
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
        {
            id: 5,
            icon: "https://cdn-icons-png.flaticon.com/128/562/562678.png",
            name: "Gaming",

        },
        {
            id: 6,
            icon: "https://cdn-icons-png.flaticon.com/128/1349/1349937.png",
            name: "FinTech",

        },


    ]


    return (
        <>
            <Header />
            <TableHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                Our Tableau Development Services
            </Typography><br />
            <WebServices teachers={TableServe} />
            <TableProcess />
            <TabBenefits />
            <TabServe />
            {/* <Price plans={_pricingMarketing2} /> */}
            <MarketingFeaturedPosts posts={Tableposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}