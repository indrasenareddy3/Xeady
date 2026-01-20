import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import DApp from "./DApp";
import DApp2 from "./DApp2";
import DFaqs from "./DFaqs";
import DappHero from "./DappHero";
import Platforms from "./Platforms";
import SBenefits from "./SBenefits";
import WhyRe from "../../Retail Components/WhyRe";
import Discuss from "../../Engage Components/Discuss";
import WebServices from "../../Web Components/WebServices";

export default function DAP() {

    const dServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Decentralized Exchange (DEX) Development",
            role: "Our dApp engineers are experts at building decentralized, safe, and reliable exchanges. We use blockchain technology to protect privacy, anonymity, and trustless peer-to-peer trading. We offer scalable, effective, and non-custodial DEX solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "User Interface Design",
            role: "Our dApp developers are experts at creating logical, approachable, and eye-catching user interfaces for decentralized apps. To provide flawless customer experiences, we place a high priority on security, scalability, and simplicity.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Smart Contract Development",
            role: "Securing, optimizing, and deploying smart contracts—which underpin decentralized applications—is an area of expertise for our dApp engineers. Our use of blockchain technology enables us to design automated, transparent, and trustless agreements that optimize user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Decentralized Gaming Apps",
            role: "Developing decentralized gaming apps with blockchain integration for safe and open gameplay is a specialty of our dApp developers. With play-to-earn models, strong smart contract capabilities, and NFT compatibility, we provide immersive experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Custom dApps and Integration",
            role: "Specialized in creating and integrating custom dApps, our developers offer customized solutions that interface with current systems with ease. We make sure that optimized decentralized apps are functional, secure, and scalable.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "dApp Testing",
            role: "With a focus on security, functionality, and performance, our dApp engineers are experts at comprehensive testing. For smooth decentralized application deployment, we are experts in smart contract audits, UX evaluations, and integration testing.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "dApp Porting",
            role: "Assuring a smooth transition between blockchain platforms, our dApp engineers are experts in seamless porting. To help your dApp succeed in a variety of settings, we preserve functionality, improve compatibility, and optimize speed.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "dApp Consultation",
            role: "In order to provide safe and scalable decentralized applications, our dApp developers provide professional advice on blockchain platforms, smart contracts, and decentralized storage.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "MVP Development",
            role: "Our dApp developers are excellent MVP developers who provide working prototypes quickly. We prioritize key features, quick deployment, and user input integration to make sure your decentralized application effectively serves market demands.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "dApp Upgrades",
            role: "Upgrading and improving functionality, security, and performance are our dApp developers' areas of expertise. We use the most recent blockchain technology to make sure your decentralized application stays state-of-the-art and complies with regulatory requirements.",
            ratingNumber: "Learn more",
        },


    ]


    return (
        <>
            <Header />
            <DappHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "3rem" }} spacing={2}>
                <Typography variant="h2">
                    Our dApp Developer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={dServe} />
            <DApp />
            <SBenefits />
            <Platforms />
            <Discuss />
            <DApp2 />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated dApp Developers from Us</Typography>
            </Container>
            <WhyRe />
            <DFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}