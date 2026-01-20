import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import HypeFaqs from "./HypeFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import HypHero from "../Blockchain Sec Components/HypHero";

export default function HyperLedgerView() {

    const HypServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Hyperledger Consulting",
            role: "To navigate complexity and realize the full potential of distributed ledger technology, our hyperledger consulting services offer specialized solutions, knowledgeable guidance, and unmatched expertise.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "User Experience & Technical Design",
            role: "Making Use of Hyperledger Knowledge to Smoothly Combine Technical Design and User-Friendly Interfaces to Increase Blockchain Solution Adoption, Efficiency, and Accessibility.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Hyperledger Application Development",
            role: "With our expertise in developing hyperledger applications, we can create customized solutions that seamlessly integrate distributed ledger technology to improve your business processes' efficiency, security, and creativity.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Smart Contracts and Chaincode development",
            role: "Our Hyperledger Professionals Are Proficient in Chaincode and Smart Contract Development, Ensuring Secure, Immutable, and Transparent Transactions for Your Business Processes Using Distributed Ledger Technology",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Maintenance and Support",
            role: "Ensuring the ongoing stability, security, and performance of your blockchain solutions, our hyperledger maintenance and support services provide proactive monitoring, timely updates, and expert assistance.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Migration and upgrades",
            role: "Our Hyperledger Specialists Handle Upgrades and Migrations with Ease, Guaranteeing Seamless Transitions, Improved Features, and Future-Proofing for Your Blockchain Solutions with Little Downtime",
            ratingNumber: "Learn more",
        }


    ]
    const HypServe2 = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Hyperledger Fabric",
            role: "An open-source blockchain architecture for enterprise applications is called Hyperledger Fabric. It provides robust security, configurable smart contracts, and modular design to enable scalable and effective business processes in a range of industries.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Hyperledger Iroha",
            role: "The open-source blockchain platform Hyperledger Iroha is designed for straightforward, decentralized applications. It is perfect for mobile and IoT integrations and has an effective command-based approach and user-friendly interface.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Hyperledger INDY",
            role: "A blockchain architecture for decentralized identity management is called Hyperledger Indy. It offers resources for establishing and maintaining digital identities while guaranteeing platform interoperability, privacy, and security.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Hyperledger Burrow",
            role: "An open-source blockchain technology called Hyperledger Burrow has a permissioned smart contract interpreter. It is optimized to enable quick, safe, and effective smart contract execution and supports the Ethereum Virtual Machine (EVM).",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Hyperledger Sawtooth",
            role: "Blockchain technology that is modular and built for scalability is called Hyperledger Sawtooth. Enterprise-grade blockchain applications can be developed more easily with its support for various consensus techniques, such as Proof of Elapsed Time (PoET).",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hyperledger Caliper",
            role: "One blockchain benchmarking tool that assesses performance across different blockchain implementations is called Hyperledger Caliper. It helps developers optimize and assess their blockchain implementations by offering data like transaction throughput and latency.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hyperledger Explorer",
            role: "For the purpose of visualizing and tracking Hyperledger networks, a blockchain module called Hyperledger Explorer was created. To promote transparency and analysis, it provides insights into blockchain data, including blocks, transactions, and network activity.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hyperledger Composer",
            role: "A framework called Hyperledger Composer makes it easier to develop and implement blockchain applications on Hyperledger Fabric by giving users the ability to model business networks, specify logic, and link current systems.",
            ratingNumber: "Learn more",
        },



    ]


    return (
        <>
            <Header />
            <HypHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                    <Typography variant="h2">
                        Hire Dedicated Hyperledger Developers to unlock our hyperledger expertise
                    </Typography>

                </Stack>
            </Container ><br />
            <WebServices teachers={HypServe} />
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "5rem" }}>
                Our Hyperledger Expertise
            </Typography><br />
            <WebServices teachers={HypServe2} /><br /><br />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated HyperLedger Developers from Us</Typography>
            </Container>
            <WhyRe />
            <HypeFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}