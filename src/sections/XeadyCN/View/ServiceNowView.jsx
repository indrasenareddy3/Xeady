import { Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import N2 from 'src/assets/data/Images2/N2.jpg'

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Serve from "./Serve";
import NowHero from "../Now Components/NowHero";
import Discuss from "../Engage Components/Discuss";
import SBenefits from "../Now Components/SBenefits";
import NowProcess from "../Now Components/NowProcess";
import WebServices from "../Web Components/WebServices"

export default function ServiceNowView() {
    const SServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11511/11511952.png",
            name: "ServiceNow IT Service Management (ITSM)",
            role: "Make IT operations more efficient by utilizing ServiceNow IT Service Management. Streamline processes, address problems more quickly, and enhance service delivery to boost productivity and create great user experiences throughout your company.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4149/4149659.png",
            name: "ServiceNow IT Operations Management (ITOM)",
            role: "ServiceNow IT Operations Management (ITOM) can help you optimize your IT infrastructure. To guarantee the dependability and efficiency of your IT infrastructure, automate processes, get real-time visibility, and proactively identify and fix problems.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4318/4318410.png",
            name: "ServiceNow Platform Migration",
            role: "Using our migration services, make the switch to the ServiceNow platform fluid. Our goal is to maximize ServiceNow's capabilities while ensuring a seamless transfer process that maintains functionality and data integrity.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2405/2405250.png",
            name: "ServiceNow Asset Management",
            role: "Utilize ServiceNow Asset Management to get the most out of your assets. To increase cost savings and operational efficiency, automate lifecycle activities, maximize asset use, and get total asset visibility.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11559/11559058.png",
            name: "ServiceNow IT Security Management (ITSM)",
            role: "By using ServiceNow IT Security Management (ITSM), you can improve your IT security posture. Efficiently protect your company's data and assets by optimizing security processes, automating threat response, and giving incidents priority.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1681/1681688.png",
            name: "ServiceNow HR Service Delivery (HRSD)",
            role: "Employ ServiceNow HR Service Delivery (HRSD) to revolutionize your HR processes. To increase employee engagement and productivity, give staff members self-service HR resources, optimize HR procedures, and improve employee cultures.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3043/3043474.png",
            name: "ServiceNow Cloud Infrastructure Management",
            role: "ServiceNow Cloud Infrastructure Management can help you optimize your cloud infrastructure. To get the most out of your cloud investments, automate provisioning and management processes, gain visibility into cloud resources, and guarantee compliance.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/950/950299.png",
            name: "ServiceNow Customer Service Management",
            role: "Using ServiceNow Customer Service Management, raise customer satisfaction levels. Facilitate case resolution, provide agents with insights to increase client loyalty, and provide individualized, omnichannel support experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1469/1469884.png",
            name: "ServiceNow Consulting & Implementation",
            role: "Utilize our implementation and consulting services to fully realize the potential of ServiceNow. From strategy formulation to implementation and optimization, our professionals offer customized solutions that guarantee your business will get the most out of them.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2618/2618477.png",
            name: "ServiceNow Support",
            role: "Make sure everything runs well by using our ServiceNow support services. To keep your ServiceNow platform operating effectively and efficiently, we provide complete support that includes problem solving, troubleshooting, and continuous maintenance.",
            ratingNumber: "Learn more",
        },


    ]



    const Nowposts = [{
        id: 1,
        title: "Simplifying Information Technology Service Administration ",
        description: "To improve service delivery, automate workflows, and streamline IT operations, our team used ServiceNow IT Service Management (ITSM). In order to meet the unique needs of the client, we tailored the platform and integrated it with the current systems to provide smooth data interchange.",
        coverUrl: "https://www.totaljobs.com/advice/wp-content/uploads/information-technology-it-administrator-job-description.jpg",

    },
    {
        id: 2,
        title: "Improving the Delivery of HR Services",
        description: "In order to automate HR procedures, optimize workflows, and enhance employee experiences, our team used ServiceNow HR Service Delivery (HRSD). The platform's self-service features, performance management, and employee onboarding were all tailored to the client's particular HR needs.",
        coverUrl: N2,

    },
    {
        id: 3,
        title: "Enhancing Ownership Structure",
        description: "To automate asset lifecycle procedures, enhance asset usage, and centralize asset data, our team deployed ServiceNow Asset Management. In order to deliver real-time insights on asset performance and compliance, we tailored the platform to interface with the client's current systems.",
        coverUrl: "https://www.talentlms.com/blog/wp-content/uploads/2022/10/TLMS_20221003B_1200x628.png",

    },
    {
        id: 4,
        title: "Streamlining Operations for Customer Service",
        description: "Our team implemented ServiceNow Customer Service Management (CSM) to centralize customer service operations, automate workflows, and improve service delivery. We customized the platform to integrate with the client's CRM system, enabling a seamless flow of data and enhancing agent productivity.",
        coverUrl: "https://www.crmjetty.com/wp-content/uploads/2021/03/Customer_Self_Service_Portal__The_Future_of_Customer_Support.jpg",

    },

    ]



    return (
        <>
            <Header />
            <NowHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                    Our ServiceNow Developers Can Help You With
                </Typography>
            </Container><br />
            <WebServices teachers={SServe} /><br /><br /><br />
            <Discuss />
            <NowProcess />
            <SBenefits />
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                    Industries We Serve
                </Typography>
            </Container><br /><br />
            <Serve />
            {/* <Price plans={_pricingMarketing2} /> */}
            <MarketingFeaturedPosts posts={Nowposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}