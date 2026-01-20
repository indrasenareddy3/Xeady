import { Container, Typography } from "@mui/material";

import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import { _testimonials, _pricingMarketing3 } from "src/_mock";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Why from "../HireTeam Components/Why";
import Steps from "../Ecommerce Components/Steps";
import Hosted from "../Ecommerce Components/Hosted";
import Hosted2 from "../Ecommerce Components/Hosted2";
import HereWhy from "../Ecommerce Components/HereWhy";
import ComHero from "../Ecommerce Components/ComHero";
import Commerce from "../Ecommerce Components/Commerce";
import HostCompo from "../Ecommerce Components/HostCompo";
import HostCards from "../Ecommerce Components/HostCards";
import HostCompo2 from "../Ecommerce Components/HostCompo2";
import EcommerceCards from "../HireTeam Components/EcommerceCards";

export default function EcommerceView() {

    const EcomServe = [

        {
            id: "1",

            name: "01",
            role: "When launching an online business, many would-be business owners battle with uncertainty. Prior to getting started, it's critical to identify your niche, target market, and distinctive value offer.",

        },
        {
            id: "2",

            name: "02",
            role: "Many technical elements, including website creation, payment processing, and cybersecurity, are involved in starting an online business. Navigating these obstacles might be intimidating if you lack the requisite experience.",

        },
        {
            id: "3",

            name: "03",
            role: "You risk releasing a good or service that doesn't appeal to your target market if you don't carry out adequate market research first. Success requires an understanding of rivals, industry trends, and consumer preferences.",

        },
        {
            id: "4",
            name: "04",
            role: "Starting an internet company without a well-thought-out plan can lead to inefficiencies, lost opportunities, and resource waste. Long-term viability requires a thorough company strategy that details your objectives, tactics, and financial projections.",

        },
        {
            id: "5",

            name: "05",
            role: "Operating an internet business lawfully and morally requires navigating a number of legal and regulatory requirements, including business registration, tax duties, and data protection rules. Ignoring these duties may result in expensive fines and legal problems.",

        },
        {
            id: "6",

            name: "06",
            role: "Without efficient marketing, your internet business will fail even with a fantastic product or service. Creating and implementing a marketing plan that attracts attention, produces leads, and turns consumers is a challenge for many business owners.",

        },

    ]


    const Composts = [{
        id: 1,
        title: "Empowering B2B eCommerce Platform",
        description: "In order to meet the client's specific business requirements, our team created a custom B2B eCommerce platform that integrated features like account-based access control, bulk ordering, and tiered pricing. In order to facilitate order processing and inventory management, we made sure that the connectivity with the current ERP systems was seamless.",
        coverUrl: "https://dynamicweb.com/Admin/Public/GetImage.ashx?image=%2FFiles%2FImages%2Fshutterstock_2052112028.eps&width=640&format=webp",

    },
    {
        id: 2,
        title: "Streamlining Online Reservation Systems",
        description: "Our group created a unique e-commerce website with real-time inventory management, sophisticated booking features, and smooth connectivity with payment gateways and travel APIs. In order to increase user engagement and conversion, we concentrated on responsive design, simple navigation, and customized booking experiences.",
        coverUrl: "https://acropolium.com/img/articles/custom-hotel-booking-system/img01.jpg",

    },
    {
        id: 3,
        title: "Improving The Online Shopping Experience",
        description: "Using the client's corporate identity, customer preferences, and business goals in mind, our team created a unique eCommerce platform. Effortlessly navigating websites, user-friendly interfaces, and safe payment gateways were made possible by utilizing contemporary technologies and flexible design concepts.",
        coverUrl: "https://www.moengage.com/wp-content/uploads/2019/07/shutterstock_215646703.png",

    },
    


    ]


    return (
        <>
            <Header />
            <ComHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Commerce />
            <Container style={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ textAlign: "center" }}>
                    If you want to create an online business but don&apos;t know where to begin, here are some typical issues individuals run into and some things you should stay away from
                </Typography>
            </Container><br />
            <EcommerceCards teachers={EcomServe} />
            <Container
                sx={{
                    pt: { xs: 10, md: 15 },
                    pb: { xs: 5, md: 10 },
                }}>
                <Hosted />
                <HostCompo />
            </Container>
            <main style={{ backgroundColor: "#f2f2f2" }}>
                <Container
                    sx={{
                        pt: { xs: 10, md: 15 },
                        pb: { xs: 5, md: 10 },
                    }}
                >
                    <Hosted2 />
                    <HostCompo2 />
                    <HostCards plans={_pricingMarketing3} />
                </Container>
            </main>
            <HereWhy />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Steps />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Team from Us</Typography>
            </Container>
            <Why />
            <MarketingFeaturedPosts posts={Composts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}