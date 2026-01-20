import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Deliver from "../Web Components/Deliver";
import Discuss from "../Engage Components/Discuss";
import WebProcess from "../Web Components/WebProcess";
import WebServices from "../Web Components/WebServices";
import LandingHero from "../Web Components/LandingHero";

export default function WebView() {
    const WebServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Web Application Development",
            role: "Make the most of your online presence by using our custom web application development services. We create specialized solutions using state-of-the-art technology for user-friendly, safe apps from concept to launch. Together, let's create something truly amazing.,",
            ratingNumber1: "LEARN MORE",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Website Design and Development",
            role: "Invest in website design and development services from us to improve your online visibility. We customize every element, from eye-catching looks to flawless functioning, to suit your brand and successfully engage your audience. Come together and let's do something amazing.",
            ratingNumber2: "LEARN MORE",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Web Portal Development",
            role: "Utilize our Web Portal Development services to revolutionize your online experience. Our specialty is developing strong features and user-friendly interfaces that are customized to meet your unique requirements. Together, let's create a portal that fuels your success.",
            ratingNumber3: "LEARN MORE",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "UI & UX Design",
            role: "Increase user engagement by utilizing our knowledge of UI and UX design. We create user-friendly interfaces by combining creativity with utility, guaranteeing smooth interactions that enthrall your audience and propel your business forward.",
            ratingNumber4: "LEARN MORE",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "API Development and Integration",
            role: "Using our API Development and Integration services, you can make your systems more efficient. Our expertise lies in developing strong APIs and smooth connections, optimizing workflows and improving communication to foster productivity and creativity inside your enterprise.",
            ratingNumber5: "LEARN MORE",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Ecommerce Development",
            role: "Boost your online sales with our Ecommerce Development solutions. We create user-friendly interfaces and robust functionalities tailored to your business needs, ensuring a seamless shopping experience that drives conversions and customer satisfaction",
            ratingNumber6: "LEARN MORE",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "CMS Development",
            role: "Use our CMS Development services to streamline content management. We create user-friendly interfaces and robust functionalities that enable you to effortlessly generate, distribute, and oversee digital content, hence fostering customer loyalty and business expansion.",
            ratingNumber7: "LEARN MORE",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Maintenance and Support",
            role: "Our maintenance and support services will guarantee continuous performance. We guarantee continuous operations and commercial peace of mind by offering prompt updates, professional assistance, and troubleshooting to keep your systems operating efficiently.",
            ratingNumber8: "LEARN MORE",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Front-end Web Development",
            role: "Create compelling user experiences by utilizing our Front-end Web Development services. Our specialty is developing dynamic features and responsive interfaces that successfully captivate and entertain your audience.",
            ratingNumber9: "LEARN MORE",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Back-end Web Development",
            role: "Use our experience with back-end web development to power your digital infrastructure. Our expertise lies in developing resilient server-side structures and expandable databases, guaranteeing uninterrupted operation and efficiency for your online applications.",
            ratingNumber10: "LEARN MORE",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11861/11861533.png",
            name: "DevOps & Cloud",
            role: "Acquire scalability and agility by utilizing our DevOps & Cloud services. We optimize infrastructure management, automate workflows, and streamline deployment processes to enable your company to develop more quickly and operate at peak efficiency in the cloud.",
            ratingNumber11: "LEARN MORE",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11449/11449999.png",
            name: "Quality Assurance and Testing",
            role: "Our quality assurance and testing services will guarantee faultless functionality. Our high-quality software solutions surpass your expectations by utilizing sophisticated technologies and strict testing techniques to identify and fix problems.",
            ratingNumber12: "LEARN MORE",
        },
    ]


    return (
        <>
            <Header /><br /><br /><br />
            <LandingHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ mb: 5, textAlign: "center", marginTop: "6rem" }}>
                Our Web Application Development Services
            </Typography>
            <WebServices teachers={WebServe} />
            <Deliver />
            <WebProcess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Discuss />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    );

}