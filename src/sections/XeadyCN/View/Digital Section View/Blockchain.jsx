import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import DedWorks from "../Prod Components/DedWorks";
import Approach from "../../Block Component/Approach";
import BlockHero from "../../Block Component/BlockHero";
import WebServices from "../../Web Components/WebServices";
import Blockprocess from "../../Block Component/Blockprocess";



export default function Blockchain() {

    const BlockServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Cryptocurrency Development",
            role: "Developing safe, decentralized digital money and tokens by utilizing blockchain technology. Our offerings to companies across the globe include blockchain integration, ICO/STO launch, smart contract development, and bespoke coin generation.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Crypto Wallets Development",
            role: "Creating digital wallets that are user-friendly, safe, and can be used to transmit and receive cryptocurrency. We also provide services like blockchain network integration, multi-currency wallet construction, and the deployment of strong security measures.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "NFT Marketplace Development",
            role: "Establishing decentralized marketplaces to purchase, trade, and exchange non-fungible tokens (NFTs). Among the services we offer for NFT ecosystems are the creation of smart contracts, integration, and marketplace design.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Smart Contract Development",
            role: "To automate and safeguard transactions on blockchain networks, self-executing digital contracts can be created. Design, scripting, auditing, and integration of smart contracts for different decentralized apps are among our services.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "ICO and IEO Development",
            role: "Organizing fundraising events using blockchain platforms by facilitating Initial Exchange Offerings (IEO) and Initial Coin Offerings (ICO). Development of smart contracts, launch plan implementation, and token creation are all included in our services.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Centralized / Decentralized Exchange Development",
            role: "Creating dependable and expandable bitcoin trading systems to enable safe digital asset transactions. We offer exchange platform development, regulatory compliance implementation, and liquidity integration services.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Hyperledger Solutions",
            role: "Utilizing Hyperledger frameworks to implement blockchain solutions for businesses. We offer permissioned blockchain network design, development, implementation, and maintenance services that are customized to meet the needs of certain use cases and business objectives.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Dedicated Blockchain Development",
            role: "Developing personalized blockchain applications to tackle distinct business problems and prospects. We guarantee maximum performance and scalability with our end-to-end development services, which include conception, design, implementation, and maintenance.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "End-to-end Blockchain Development",
            role: "Offering full-service blockchain solutions, from design to deployment. To ensure the success and scalability of projects, we offer requirements analysis, architecture design, creation of smart contracts, testing, deployment, and continuous maintenance.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "POC Development",
            role: "Developing blockchain proof-of-concept solutions to demonstrate possible advantages and confirm viability. We provide quick prototype, functional testing, and insightful analysis for future development and deployment.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Blockchain Consultation",
            role: "Providing professional direction and tactical counsel regarding the adoption and application of blockchain technology. For a successful blockchain integration, we provide use case identification, regulatory compliance advice, roadmap planning, and feasibility assessments.",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Custom Blockchain App",
            role: "Modifying blockchain applications to suit particular business requirements. We provide ideation, design, development, and deployment services for decentralized applications (DApps) across a range of sectors and use cases.",
            ratingNumber: "Learn more",
        },

    ]
    return (

        <>
            <Header />
            <BlockHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Blockchain Development Services
                </Typography>

            </Stack><br />
            <WebServices teachers={BlockServe} />
            <Approach />
            <Blockprocess />
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center" }}>
                    Your ideal choice, whether you need just any one talent or a full-cycle development team
                </Typography>
            </Container>
            <DedWorks />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}