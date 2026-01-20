import { Typography } from "@mui/material";

import { _tours } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Apps from "../../MobileDev Components/Apps";
import MHero from "../../MobileDev Components/MHero";
import WebServices from "../../Web Components/WebServices";
import Customprocess from "../../MobileDev Components/Customprocess";

export default function MobileView() {

    const MobileServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2335/2335265.png",
            name: "Legacy App Modernization",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5675/5675005.png",
            name: "Blockchain",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5813/5813716.png",
            name: "iOS App Development",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/12131/12131635.png",
            name: "Android App Development",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Native and cross-platform solutions",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Second platform app development",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "UI/UX Design",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Consulting & Prototyping",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Automated QA & Testing",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Power management, notification & geofencing",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11861/11861533.png",
            name: "Embedded Android Development and Customization",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11449/11449999.png",
            name: "Maintenance & Post Warranty Support",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber: "Learn more",
        },
    ]


    const Mobileposts = [{
        id: 1,
        title: "ChatBot Development for HealthCare Industry",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 2,
        title: "Integrating the Bella Chatbot with Amazon's Virtual Assistant, Alexa",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 3,
        title: "UI/UX Development for Energy Management Software",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 4,
        title: "How We Helped PRS Courier Services Digitize their Business",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },


    ]



    return (
        <>
            <Header />
            <MHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                Mobile App Development Services
            </Typography>
            <WebServices teachers={MobileServe} />
            <Customprocess />
            <Apps tours={_tours} />
            {/* <Price plans={_pricingMarketing2} /> */}
            <MarketingFeaturedPosts posts={Mobileposts} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}