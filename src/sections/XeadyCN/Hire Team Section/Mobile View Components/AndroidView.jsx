import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import And1 from 'src/assets/data/Images2/And1.jpg';
import And2 from 'src/assets/data/Images2/And2.jpg';
import And3 from 'src/assets/data/Images2/And3.jpg';
import And4 from 'src/assets/data/Images2/And4.png';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import AndroidFaqs from "./AndroidFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import Aprocess from "../Mobile Components/Aprocess";
import WebServices from "../../Web Components/WebServices";
import AndroidHero from "../Mobile Components/AndroidHero";

export default function AndroidView() {
    const AndroidServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Android App Development",
            role: "Take use of our Android developers to unlock customized solutions. Custom Android apps that are made to your exact specifications are created by us, from conception to completion, guaranteeing flawless operation and outstanding user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Hybrid Android App Development",
            role: "Get the most out of both worlds by working with our Android developers. Our expertise lies in developing hybrid applications, making use of web technologies to effectively and efficiently provide cross-platform solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Android App Migration",
            role: "Count on the smooth app migration of our Android developers. Because we have experience with data migration and modernizing legacy systems, we can guarantee a seamless transfer to newer platforms without sacrificing usability.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Native Android App Development",
            role: "For top-notch native apps, trust our Android developers. We create feature-rich, high-performance apps that meet your needs and provide the best possible user experience by utilizing the Android SDK and best practices.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Android App Testing",
            role: "Our Android developers are experts in thorough app testing; they apply a variety of functional, compatibility, and usability tests across a wide range of devices and operating system versions to guarantee optimal performance, security, and user experience.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Android App Support & Maintenance",
            role: "In order to keep your app dependable and current, our Android developers specialize in supplying excellent app support and maintenance. They provide frequent updates, bug fixes, performance improvements, and user feedback integration.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Hire Android Developers",
            role: "We provide scalable, high-quality apps that are customized to your needs by our unparalleled team of Android developers. Employ us to benefit from creative solutions, smooth integration, and top-notch Android device user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Android App UI/UX Design",
            role: "Our Android developers are experts at creating UI/UX designs that are both aesthetically pleasing and intuitive, guaranteeing that your app provides a captivating and user-friendly experience that draws in customers and raises their level of satisfaction overall.",
            ratingNumber: "Learn more",
        },

    ]

    const Aposts = [{
        id: 1,
        title: "Startup Success with Freelance Android Developers",
        description: "The business chose to use Upwork to find independent Android engineers. They published a thorough job description and evaluated candidates using their reviews and portfolios. Two developers with prior experience creating healthcare applications were chosen following technical interviews.",
        coverUrl: And1,

    },
    {
        id: 2,
        title: "Scaling Development Team for a Financial App",
        description: "To locate Android engineers with solid credentials in finance and security, the organization turned to LinkedIn. To make sure candidates had the required abilities, they performed a multi-stage interview process that included technical evaluations. Maintaining team cohesion also meant taking cultural fit into account.",
        coverUrl: And2,

    },
    {
        id: 3,
        title: "Hiring In-House Android Developers for a Retail App",
        description: "The business made the decision to assemble a group of Android developers internally. They posted job openings with good pay and benefits on Indeed and Glassdoor. They put a lot of effort into selecting developers that had a background in e-commerce apps and great UI/UX expertise.",
        coverUrl: And3,

    },
    {
        id: 4,
        title: "Leveraging Remote Android Developers for Global Expansion",
        description: "In order to gain a variety of viewpoints and local knowledge, the company decided to employ remote Android developers from various areas. They conducted interviews with candidates emphasizing language proficiency and intercultural communication after using Toptal to identify highly competent developers.",
        coverUrl: And4,

    },

    ]


    return (

        <>
            <Header />
            <AndroidHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Android Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={AndroidServe} />
            <Aprocess />

            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Android Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Aposts} />
            <AndroidFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}