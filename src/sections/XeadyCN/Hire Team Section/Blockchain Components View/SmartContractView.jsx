import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import SmartHero from "./SmartHero";
import SmartFaqs from "./SmartFaqs";
import SmartCases from "./SmartCases";
import Smartprocess from "./Smartprocess";
import SmartBenefits from "./SmartBenefits";
import Smartprocess2 from "./Smartprocess2";
import WhyRe from "../../Retail Components/WhyRe";
import Discuss from "../../Engage Components/Discuss";
import WebServices from "../../Web Components/WebServices";

export default function SmartContractView() {
    const SmartServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Hyperledger Consulting",
            role: "Our Developers are proficient in Composer, Hyperledger Fabric, and other smart contract frameworks. Because of their expertise in blockchain architecture, they can design and implement unique solutions that are tailored to your company's needs.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "User Experience & Technical Design",
            role: "Strong technological ideas combined with intuitive user interfaces are the area of expertise for our developers in smart contract implementation. They ensure seamless interaction and continuous functioning for your blockchain apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Hyperledger Application Development",
            role: "Our developers of smart contracts are experts in Hyperledger frameworks and can create unique solutions to meet your company's requirements. For your business, they guarantee scalable, safe, and effective blockchain solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Smart Contracts and Chaincode development",
            role: "Your blockchain applications will be seamlessly automated, transparent, and secure thanks to the expertise of our smart contract developers in creating and implementing chaincode and smart contracts.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Maintenance and Support",
            role: "You may concentrate on your main business while our smart contract developers take care of your blockchain apps' stability, security, and maximum performance. We offer continuous maintenance and support services.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Migration and upgrades",
            role: "Our team of smart contract developers specializes in the seamless migration and updates of blockchain apps, guaranteeing seamless transfers to newer iterations or platforms while preserving data integrity, functionality, and security.",
            ratingNumber: "Learn more",
        }


    ]

    return (
        <>
            <Header />
            <SmartHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Stack sx={{ textAlign: "center", marginTop: "3rem" }} spacing={2}>
                    <Typography variant="h2">
                        Our Smart Contract Developer&apos;s Expertise
                    </Typography>

                </Stack>
            </Container ><br /><br />
            <WebServices teachers={SmartServe} />
            <Smartprocess2 />
            <SmartCases />
            <Discuss />
            <Smartprocess />
            <main style={{ backgroundColor: "#f2f2f2", padding: "4rem" }}>
                <SmartBenefits />
            </main><br /><br />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated SmartContract Developers from Us</Typography>
            </Container>
            <WhyRe />
            <SmartFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />


        </>
    )
}