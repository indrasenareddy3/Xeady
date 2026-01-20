import { Stack, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import S1 from 'src/assets/data/Images2/S1.jpg';
import S2 from 'src/assets/data/Images2/S2.jpg';
import S3 from 'src/assets/data/Images2/S3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import SThero from "../../Studio Components/SThero";
import Designs from "../../Studio Components/Designs";
import Discuss from "../../Engage Components/Discuss";
import WebServices from "../../Web Components/WebServices";
import StudProcess from "../../Studio Components/StudProcess";
import StudBenefits from "../../Studio Components/StudBenefits";



export default function Studioview() {

    const StudServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Product Designs",
            role: "Discover the potential of your brand with our Custom Product Designs. Innovative ideas, skillful craftsmanship, and tailored solutions—all combined to bring your product to new heights. Together, let's develop your idea.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Technical Designs",
            role: "Bringing concepts to life with accuracy and skill. Our Technical Designs service provides all-inclusive solutions that seamlessly realize your idea by fusing technical mastery with creative vision.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Agile UX Designs",
            role: "Agile UX Designs may completely transform user experiences. Our dynamic and intuitive interfaces engage and excite users at every touchpoint by seamlessly fusing agile approaches with user-centric design concepts.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Design Strategy & Branding",
            role: "Improve the identity of your brand with our services for Design Strategy & Branding. We customise techniques that resonate and create enduring impressions, from creating captivating storylines to creating powerful graphics.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Design Thinking",
            role: "Boost creativity by applying design thinking. In order to find original solutions that satisfy user demands and promote corporate success, our collaborative approach nurtures creativity, empathy, and problem-solving skills. Come up with ideas and create together.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Web & Mobile App Designs",
            role: "Converting concepts into smooth digital interactions. Your online presence will effortlessly attract users across platforms and devices thanks to the combination of easy functionality and aesthetically pleasing design found in our web and mobile app designs.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Sketches, Blueprints, & Wireframes",
            role: "Building precisely and clearly the foundation for your concept. Our service for creating sketches, blueprints, and wireframes turns concepts into functional frameworks that provide fine-grained guidance at each stage of your project.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "High-fidelity Prototypes",
            role: "High-fidelity prototypes allow you to see your concept come to life. Our service creates interactive prototypes that closely resemble the finished product and provide a hands-on look to improve and enhance user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "UX Testing & Consulting",
            role: "Increase user happiness with UX consulting and testing. Our service makes sure your digital goods surpass expectations and encourage long-lasting engagement by optimizing user experiences through meticulous analysis and professional insights.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "UX Consulting",
            role: "Utilize UX consulting to increase user happiness. Our service provides specialized tactics and knowledgeable direction to improve digital experiences, enabling your brand to establish a strong connection with consumers and produce significant outcomes.",
            ratingNumber: "Learn more",
        },


    ]

    const StudPosts = [{
        id: 1,
        title: "Healthcare App Redesign",
        description: "We were hired by a healthcare startup to rebuild their mobile application in order to increase user engagement. We redesigned the app's UI using iterative design and user research, which resulted in a 25% increase in daily active users and a 30% increase in user retention.",
        coverUrl: S1,

    },
    {
        id: 2,
        title: "Enterprise Software Modernization",
        description: "To update their antiquated software system, an enterprise software company came to us for help. Through the implementation of microservices architecture and cloud-based infrastructure migration, we were able to improve system performance and reliability by 40% by improving scalability and minimizing downtime.",
        coverUrl: S2,

    },
    {
        id: 3,
        title: "E-commerce Platform Optimization",
        description: "One of the top online retailers collaborated with our team to make their website mobile-friendly. Within three months, we increased mobile conversions by 20% and decreased bounce rates by 15% by introducing responsive design and optimizing page load speeds.",
        coverUrl: S3,

    },



    ]


    return (
        <>
            <Header />
            <SThero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Design Services
                </Typography>

            </Stack><br />
            <WebServices teachers={StudServe} />
            <StudProcess />
            <StudBenefits />
            <Designs />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Discuss />
            <MarketingFeaturedPosts posts={StudPosts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}