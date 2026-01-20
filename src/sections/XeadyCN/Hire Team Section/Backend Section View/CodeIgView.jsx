import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import CodeFaqs from "./CodeFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import CodeHero from "../Backend Section Components/CodeHero";
import CategoryHotNew from "../../HomeComponents/CategoryHotNew";
import Codeprocess from "../Backend Section Components/Codeprocess";

export default function CodeIgView() {


    const CodeServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "CodeIgniter Application Development",
            role: "Meet our seasoned experts to learn about our unmatched CodeIgniter programming experience. We provide expertise in all facets of application development, from custom solutions to seamless integration.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Consulting",
            role: "Take use of the extensive experience of our CodeIgniter engineers for consultancy work. You can rely on us to improve your project with our unmatched insights and solutions, whether you need help with optimization, troubleshooting, or strategic counsel.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Cloud Solutions",
            role: "Utilize the skills of our CodeIgniter experts to take your business to the cloud. We provide dependable, effective, and secure cloud solutions for your apps, from smooth migration to scalable architecture.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "CodeIgniter Web Development",
            role: "Discover countless opportunities with the web development experience of our CodeIgniter specialists. We create customized solutions that transform user experiences and promote corporate success, ranging from dynamic websites to intricate web applications.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Custom Database Development",
            role: "Discover the power of custom database solutions created by our CodeIgniter programmers. We design custom databases that simplify processes and spur innovation for your company with painstaking attention to detail.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "CodeIgniter Unit and Automated Testing",
            role: "You may depend on the proficiency of our CodeIgniter developers to ensure reliable automated and unit testing. We make sure that your applications are carefully tested with painstaking precision, offering dependability, efficiency, and comfort.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Migration",
            role: "Utilize the migration skills of our CodeIgniter engineers to seamlessly migrate your applications. We guarantee a seamless transition from outdated systems to contemporary platforms while maintaining functionality and data integrity.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Maintenance & Support",
            role: "For thorough upkeep and assistance, put your trust in our CodeIgniter developers. We guarantee the seamless operation of your apps by proactive monitoring and regular upgrades, offering dependable support anytime you require it.",
            ratingNumber: "Learn more",
        },


    ]
    const Cards = [
        {
            id: 1,
            icon: "https://cdn.iconscout.com/icon/premium/png-512-thumb/laravel-2749296-2284686.png?f=webp&w=256",
            name: "Laravel",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-code-igniter-3628106-3030926.png?f=webp&w=256",
            name: "Code Igniter",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=25037&format=png",
            name: "YII Framework",

        },
        {
            id: 4,
            icon: "https://img.icons8.com/?size=48&id=78295&format=png",
            name: "Symfony",

        }




    ]




    return (
        <>

            <Header />
            <CodeHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "3rem" }} spacing={2}>
                <Typography variant="h2">
                    Our CodeIgniter Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={CodeServe} /><br /><br />
            <Typography variant="h2" sx={{ textAlign: "center" }}>
                We Work With Several PHP Frameworks
            </Typography>
            <CategoryHotNew categories={Cards} />
            <Codeprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated CodeIgniter Developers from Us</Typography>
            </Container>
            <WhyRe />
            <CodeFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}