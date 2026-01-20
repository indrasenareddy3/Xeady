import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import WebServices from "../Web Components/WebServices";
import CustomNews from "../Custom Components/CustomNews";
import CusProcess from "../Custom Components/CusProcess";
import HeroCustom from "../Custom Components/HeroCustom";

export default function CustomView() {

    const CuServe = [
        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/16611/16611640.png",
            name: "Software Consulting",
            role: "Use our software consulting services to unleash innovation. In order to match your software projects with company objectives and provide the best possible outcomes that promote growth and success, we offer strategic advice and experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4368/4368389.png",
            name: "Enterprise Software Development",
            role: "Our corporate software development services can help your business grow. Developing software solutions that are secure, scalable, and effective for your company's demands is our specialty; they promote growth and increase productivity.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/12371/12371842.png",
            name: "Custom Software Development",
            role: "With the help of our custom software development services, bring your vision to life. We work together with you to develop and implement customized solutions that satisfy your particular company needs and promote long-term success.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11449/11449006.png",
            name: "Software Product Development",
            role: "Utilize our software product development services to maximize the potential of your product. We are experts at creating creative, user-focused solutions that engage audiences and propel long-term growth for your company, from conception to launch.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://img.icons8.com/?size=50&id=11678&format=png",
            name: "Software Integration Services",
            role: "Use our software integration services to integrate your systems seamlessly. Our specialty is the seamless integration of several software programs, guaranteeing excellent operation and data flow throughout your company to increase productivity and efficiency.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2628/2628795.png",
            name: "Software Enhancement & Modernization",
            role: "Our upgrade and modernization services can help your software systems come back to life. Our team examines, upgrades, and fine-tunes your current software to ensure it remains competitive and relevant over time, improves performance, and satisfies changing business requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/12882/12882546.png",
            name: "Project Recovery",
            role: "We intervene with skill and efficiency to save your investment when projects go south. Our skilled staff locates obstacles, rearranges schedules, and regains momentum to guarantee on-time delivery and restores faith in the accomplishment of your project.",
            ratingNumber: "Learn more",
        },

        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/14890/14890077.png",
            name: "MVP Development",
            role: "Make a quick and affordable product launch with our MVP development services. We provide top priority to user feedback, quick iterations, and key features in order to produce a working prototype that validates your concept, draws in investors, and establishes the foundation for future expansion.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10614/10614675.png",
            name: "SaaS Application Developments",
            role: "Use our professional development services to turn your ideas into scalable SaaS solutions. We create personalized cloud-based apps that are suited to your unique requirements, from conception to implementation. To grow your company in the digital world, take advantage of SaaS's accessibility, scalability, and flexibility.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3045/3045960.png",
            name: "API Development",
            role: "Our expertise in API development can let your systems speak with each other harmoniously. Enabling smooth data interchange and platform integration, we create, construct, and enhance reliable APIs that are customized to your needs. Our dependable API solutions can help you expand your options and optimize processes.",
            ratingNumber: "Learn more",
        },

    ]


    return (
        <>
            <Header /><br /><br /><br />
            <HeroCustom />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ mb: 5, textAlign: "center", marginTop: "4rem" }}>
                Our Custom Software Development Services
            </Typography>
            <WebServices teachers={CuServe} /><br /><br />
            <CustomNews />
            {/* <Price plans={_pricingMarketing2} /> */}
            <CusProcess />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}