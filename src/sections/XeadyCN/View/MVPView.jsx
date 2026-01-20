import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import MVPService from "./MVPService";
import MVPHero from "../MVP Components/MVPHero";
import Discuss from "../Engage Components/Discuss";
import MVPprocess from "../MVP Components/MVPprocess";
import WebServices from "../Web Components/WebServices";
import CategoryHotNew from "../HomeComponents/CategoryHotNew";

export default function MVPView() {
    const MVPServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6403/6403672.png",
            name: "POC Demo Development",
            role: "Use our POC demo development services to witness innovation up close. In order to validate concepts and set the path for successful projects, we quickly develop and present proof of concept solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4234/4234440.png",
            name: "MVP Ideation and Planning",
            role: "Utilize our MVP ideation and planning services to bring your vision to life. Our close collaboration enables us to establish objectives, rank features, and design a schedule for expedited MVP creation.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3463/3463480.png",
            name: "Prototyping",
            role: "Take use of our prototyping services to swiftly and effectively realize your ideas. Before moving on with full-scale development, we make interactive prototypes to see ideas through, get input, and improve designs.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/14890/14890077.png",
            name: "Pilot MVP Development",
            role: "Utilize our pilot MVP development services to get started on the path to success. In order to evaluate concepts, get user feedback, and iterate until we achieve perfection, we develop and release minimal viable products.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10816/10816144.png",
            name: "Single Feature MVP Development",
            role: "Our single feature MVP development services will help you go to market more quickly. To enable quick validation and iteration, we concentrate on creating a minimal viable product with just one crucial feature.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/555/555038.png",
            name: "End-to-end Custom MVP Development",
            role: "We provide full-cycle bespoke MVP development services, from ideation to launch. Our all-encompassing strategy guarantees the quick and effective development of minimal viable products that are customized to your particular requirements.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099546.png",
            name: "MVP for the Web and Mobile",
            role: "Our online and mobile MVP development can help you seize market opportunities. Our expertise is in creating minimal viable products that are tailored for both platforms, guaranteeing widespread accessibility and increased user interaction.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2211/2211671.png",
            name: "MVP Improvement",
            role: "By using our optimization services, you can raise the performance and user experience of your MVP. To optimize the worth and success of your product, we evaluate user input, refine features, and add improvements.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4129/4129437.png",
            name: "Moving MVP to a Full-fledged Product",
            role: "Enable your MVP to become a fully-fledged product by utilizing our smooth transition services. To satisfy changing market demands and spur growth, we increase features, scale infrastructure, and improve user experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3632/3632552.png",
            name: "MVP Consulting Services",
            role: "Make the most of the potential of your MVP by using our consulting services. To assist you in honing your MVP and finding commercial success, we provide strategic direction, market research, and product validation.",
            ratingNumber: "Learn more",
        },


    ]

    const OtherServices = [
        {
            id: 1,
            icon: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Hire Back-end Developers",

        },
        {
            id: 2,
            icon: "https://cdn-icons-png.flaticon.com/128/5687/5687273.png",
            name: "DevOps",

        },
        {
            id: 3,
            icon: "https://cdn-icons-png.flaticon.com/128/8448/8448908.png",
            name: "UI/UX ",

        },
        {
            id: 4,
            icon: "https://cdn-icons-png.flaticon.com/128/14890/14890077.png",
            name: "Hire MVP Developers",

        },

    ]

    return (

        <>
            <Header />
            <MVPHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ mb: 5, textAlign: "center", marginTop: "4rem" }}>
                Our MVP Development Services
            </Typography>
            <WebServices teachers={MVPServe} /><br /><br /><br />
            <Discuss />
            <Stack spacing={3} sx={{ textAlign: 'center', marginTop: "6rem" }}>
                <Typography variant="h2">
                    Looking For Other Services?
                </Typography>

            </Stack>
            <CategoryHotNew categories={OtherServices} />
            <MVPprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Container>
                <Stack sx={{ textAlign: "center", marginTop: "5rem" }} spacing={2}>
                    <Typography variant="h2">
                        Key Roles in Our MVP Development Team
                    </Typography>
                    <Typography variant="body" sx={{ fontSize: "19px", fontFamily: "sans-serif", alignItems: "center" }}>
                        Discover the essential roles that make up our MVP development team. From designers to developers, our team is a perfect blend of skills and expertise to ensure your MVP is a success
                    </Typography>
                </Stack>
            </Container><br />
            <MVPService />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}