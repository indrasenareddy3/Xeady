import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import ARHero from "../../AR Components/ARHero";
import ARcases from "../../AR Components/ARcases";
import ARprocess from "../../AR Components/ARprocess";
import Discuss from "../../Engage Components/Discuss";
import WebServices from "../../Web Components/WebServices";

export default function ARView() {

    const ARServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2818/2818215.png",
            name: "Web AR/ VR",
            role: "Discover virtual and augmented reality right within your web browser, providing smooth, immersive interactions that are available to a wider audience for engaging online experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/15070/15070420.png",
            name: "Location- based AR",
            role: "Location-based augmented reality elements can be integrated into applications to improve user engagement by providing immersive and tailored interactive experiences that merge digital material with the real world.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1085/1085828.png",
            name: "Web/Mobile Apps",
            role: "Ensure accessibility and engagement across multiple platforms by creating cross-platform AR/VR applications that work with mobile devices and web browsers. This will allow users to have immersive experiences no matter where they are.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/16318/16318927.png",
            name: "Backend Development",
            role: "For dependable and scalable performance in immersive digital experiences, provide a solid backend infrastructure to serve AR/VR applications. This will allow for smooth data administration, user identification, content delivery, and real-time interactions.            ",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11390/11390633.png",
            name: "3D Development",
            role: "Utilize state-of-the-art methods to bring to lifelike characters, immersive settings, and interactive items that will increase engagement and realism in AR/VR experiences with dynamic interactions and compelling graphics.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/12845/12845873.png",
            name: "Custom AR Applications",
            role: "Personalized solutions for a range of sectors and user experiences can be achieved by customizing augmented reality (AR) applications to meet unique demands, such as virtual tours, retail upgrades, training simulations, and interactive marketing campaigns.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/553/553597.png",
            name: "360° Streaming Apps",
            role: "With 360-degree streaming apps, you can provide immersive storytelling and virtual experiences that let users explore panoramic views, virtual events, and interactive narratives for engrossing and immersive online encounters.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Hardware-level Integration",
            role: "Integrate AR/VR apps with headsets, controllers, sensors, and Internet of Things (IoT) devices to create immersive experiences that are optimized for certain hardware setups and improved user engagement.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/10284/10284315.png",
            name: "3D Data Visualization",
            role: "In order to facilitate intuitive data exploration and analysis and to develop deeper insights and knowledge across a range of sectors and applications, transform complex data sets into visually engaging 3D representations.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/7644/7644369.png",
            name: "Marker-based AR Apps",
            role: "Create compelling augmented reality experiences by integrating markers, such photos or QR codes, to initiate interactive experiences. These markers should provide users with immersive digital overlays and interactions that correspond with real-world items and environments",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11861/11861533.png",
            name: "Markerless AR Apps",
            role: "Provide apps for augmented reality that don't require physical markers to function, allowing users to interact with digital content seamlessly and intuitively to create immersive and interesting experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2706/2706914.png",
            name: "Face & Gesture Recognition",
            role: "Utilize cutting-edge technologies to provide facial and gesture detection in AR/VR apps. This will enable customized interactions and immersive experiences based on the motions and expressions of the user.",
            ratingNumber: "Learn more",
        },
    ]

    const ARposts = [{
        id: 1,
        title: "Virtual Reality Training Simulator for Military",
        description: "To simulate combat scenarios and equipment operation in a safe virtual environment, we created a VR training simulator. Tactics and marksmanship were among the many scenarios that soldiers may rehearse.",
        coverUrl: "https://kssmart.co/wp-content/uploads/2022/02/4723815.png",

    },
    {
        id: 2,
        title: "Architectural Visualization Tool for Real Estate Developers",
        description: "Real-time property viewing and customization was made possible by our team's AR app. With virtual reality, users may alter plans, see interior designs, and virtually tour buildings.",
        coverUrl: "https://cdn-fklce.nitrocdn.com/kQCKyMXOwLRWOHSouqwiOoVjsewxssYF/assets/images/optimized/rev-de1a7e9/www.realrender3d.co.uk/wp-content/uploads/2023/02/19004-1536x1449.jpg",

    },
    {
        id: 3,
        title: "Education Augmented Reality App for STEM Learning:",
        description: "We developed an augmented reality software that provided engaging STEM exercises and simulations. Pupils might conduct virtual experiments, see intricate scientific concepts visualized, and engage in real-time interaction with 3D models.",
        coverUrl: "https://media.licdn.com/dms/image/D4D12AQG4sGngsZVzww/article-cover_image-shrink_720_1280/0/1656050419551?e=2147483647&v=beta&t=03CL_7td5V1MtPrdEgrvUvKcg8JYkGVmjBoyAxJ7Iok",

    },
    {
        id: 4,
        title: "Retail Augmented Reality Try-On App",
        description: "Our group created an augmented reality application that made use of cutting-edge image recognition and virtual try-on technologies. Through their iPhones, customers could virtually see themselves wearing clothing and accessories.",
        coverUrl: "https://gleecus.com/wp-content/uploads/2021/08/AR-In-Retail-700x525-1.jpg",

    },


    ]

    return (
        <>
            <Header />
            <ARHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                Our AR/VR App Development Services
            </Typography><br />
            <WebServices teachers={ARServe} />
            <ARprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <ARcases />
            <Discuss /><br /><br /><br /><br />
            <MarketingFeaturedPosts posts={ARposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}