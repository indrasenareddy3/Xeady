import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Why from "../HireTeam Components/Why";
import WeTest from "../Test Components/WeTest";
import HowTest from "../Test Components/HowTest";
import TestHero from "../Test Components/TestHero";
import TestFaqs from "../Test Components/TestFaqs";
import WebServices from "../Web Components/WebServices";

export default function TestingView() {

    const TestServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Web App Testing",
            role: "Assuring a flawless user experience and peak performance for your online apps, we are experts at web app testing, confirming functionality, compatibility, and performance across a variety of platforms.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10492/10492953.png",
            name: "Mobile App Testing",
            role: "In order to ensure a flawless user experience and optimize app performance, we offer complete mobile app testing services, guaranteeing functionality, compatibility, and performance across numerous platforms and devices.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Localization Testing",
            role: "By ensuring that your software works flawlessly in a variety of languages and cultural contexts, our localization testing services maximize the effectiveness and reach of your program while also ensuring a smooth user experience for audiences throughout the world.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9767/9767338.png",
            name: "Accessibility Testing",
            role: "Our accessibility testing guarantees that your software complies with accessibility guidelines and is inclusive, allowing all users—including those with disabilities—to efficiently access and utilize your apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1702/1702478.png",
            name: "User Experience Testing",
            role: "User experience testing makes that your software lives up to user expectations by offering simple navigation, smooth interactions, and general happiness. This increases user engagement and brand loyalty.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Exploratory Testing",
            role: "In order to find bugs, gauge usability, and determine overall quality of software, exploratory testing entails unscripted program exploration. This process yields insightful information that may be used to improve the product and increase user pleasure.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10435/10435172.png",
            name: "Manual Testing",
            role: "A comprehensive validation of software functionality, usability, and performance is possible through manual testing, which involves human testers carrying out test cases without automation. This ensures that applications are of the highest caliber and are free of errors.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10492/10492960.png",
            name: "Automated Testing",
            role: "Automated testing expedites the testing process by utilizing tools to run prewritten test scripts. This ensures consistent and repeatable validation of software functionality, performance, and dependability.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2274/2274908.png",
            name: "Usability Testing",
            role: "Usability testing assesses how simple and intuitive your program is to use, finding problems with the user interface and potential areas for change to increase user experience and happiness.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11245/11245794.png",
            name: "Integration Testing",
            role: "In order to provide a consistent user experience throughout the system, integration testing verifies how various software modules or components interact with one another.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/14106/14106213.png",
            name: "Regression Testing",
            role: "Software regressions are avoided and the stability and dependability of your apps are maintained by regression testing, which verifies that new code modifications do not negatively impact already-existing functionalities.",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/16487/16487667.png",
            name: "Compatibility Testing",
            role: "Through testing for compatibility, you can make sure that your software works consistently on a variety of platforms and configurations and that it performs well across browsers, operating systems, and devices.",
            ratingNumber: "Learn more",
        },


    ]
    return (
        <>
            <Header />
            <TestHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Stack sx={{ textAlign: "center", marginTop: "6rem" }} spacing={2}>
                    <Typography variant="h2">
                        Offshore Software Testing and QA Services
                    </Typography>
                    <Typography variant="body" sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                        For dependable and effective solutions, outsource your software testing and quality assurance requirements to us.
                        We guarantee rigorous testing
                        and adherence to quality standards with our offshore services.
                    </Typography>
                </Stack>
            </Container><br />
            <WebServices teachers={TestServe} />
            <WeTest />
            <HowTest />
            {/* <Price plans={_pricingMarketing2} /><br /><br /><br /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Team from Us</Typography>
            </Container>
            <Why />
            <TestFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}