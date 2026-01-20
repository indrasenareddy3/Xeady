import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import I3 from 'src/assets/data/Images2/I3.jpg';
import I4 from 'src/assets/data/Images2/I4.jpg';
import I1 from 'src/assets/data/Images2/I1.jpg';
import I2 from 'src/assets/data/Images2/Vehicle.jpg'

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import IOTHero from "../../IOT Components/IOTHero";
import Discuss from "../../Engage Components/Discuss";
import IOTprocess from "../../IOT Components/IOTprocess";
import WebServices from "../../Web Components/WebServices";


export default function IOTView() {
    const IOTServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: " IoT Custom Applications",
            role: "Customized solutions that combine platforms, sensors, and devices to address specific company needs and improve productivity, stimulate innovation, and optimize operations across a range of industries.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Industrial IoT (IIoT)",
            role: "Enhancing productivity, efficiency, and predictive maintenance for improved operational performance and cost savings by utilizing networked sensors, machinery, and data analytics to revolutionize manufacturing and industrial processes.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "IoT Bluetooth App Development",
            role: "Employing Bluetooth technology to facilitate smooth communication between Internet of Things devices, providing reliable connectivity options for a range of uses, such as asset tracking and smart home automation.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Hyperlocal Beacon Apps",
            role: "Businesses can interact with customers in real-time by using beacon technology to create personalized, location-based experiences. This allows businesses to present customers with offers, information, and services that are specifically tailored to their location.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "IoT & Wearable Apps",
            role: "Wearable technology can be integrated with IoT capabilities to track exercise objectives, measure health parameters, and facilitate seamless communication—all of which will improve user experience and encourage better living.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "IoT & Blockchain",
            role: "Leveraging blockchain technology to ensure safe and transparent data flow between IoT devices, improving privacy, trust, and integrity in IoT ecosystems across a range of sectors and applications",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "IoT with Data & AI",
            role: "Making the most of IoT-generated data to use artificial intelligence algorithms to provide forecasts and actionable insights that will improve decision-making and open up new avenues for efficiency and innovation",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "IoT Testing and Maintenance",
            role: "Thorough testing procedures guarantee the dependability, efficiency, and safety of Internet of Things systems, and proactive maintenance plans guarantee the best possible performance and extended life of IoT installations.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "IoT Consulting",
            role: "From conception to deployment, professional advice and strategic insights are essential for navigating the challenges of IoT implementation and guaranteeing scalable, effective, and secure IoT solutions that complement corporate goals.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "IoT Mobile & Web Apps",
            role: "Enabling users to remotely operate devices, receive real-time data, and keep an eye on IoT ecosystems from anywhere at any time by providing seamless IoT experiences across mobile and web platforms",
            ratingNumber: "Learn more",
        },

    ]

    const IOTposts = [{
        id: 1,
        title: "Smart Energy Management System",
        description: "Using a network of sensors, meters, and actuators linked to a central platform, our team suggested an Internet of Things (IoT) based smart energy management system. Facility managers received useful insights from the system, which tracked energy usage continually and performed real-time data analysis. Using information from equipment performance, occupancy trends, and weather, advanced analytics algorithms found inefficiencies, discovered anomalies, and optimized energy usage.",
        coverUrl: I1,

    },
    {
        id: 2,
        title: "Connected Fleet Management System",
        description: "In order to track vehicle position, analyze driver conduct, and improve route planning in real-time, our team designed a connected fleet management system that combined IoT devices, GPS trackers, and telematics solutions. Through a unified dashboard, the technology provided fleet managers with actionable insights based on data collected about vehicle speed, fuel usage, and maintenance schedules. Sophisticated analytical algorithms detected inefficiencies, forecasted maintenance problems, and enhanced route planning according to traffic patterns and delivery timetables.",
        coverUrl: I2,

    },
    {
        id: 3,
        title: "Smart Home Automation Platform",
        description: "To automate repetitive operations, improve security, and maximize energy efficiency, our team created a comprehensive platform for smart home automation that combined IoT devices, smart sensors, and voice-activated assistants. With the help of a smartphone app or voice commands, homeowners may now remotely manage lights, thermostats, security cameras, and other linked gadgets. To predict users' demands and automate tasks accordingly, machine learning algorithms learnt human patterns and preferences.",
        coverUrl: I3,

    },
    {
        id: 4,
        title: "Smart Agriculture Solution",
        description: "Our group put into practice a smart agricultural system that uses drones, satellite imaging, and Internet of Things sensors to track crop health metrics, weather, and soil moisture levels in real-time. The technology gathered information from many sources, applied machine learning algorithms to analyze it, and gave farmers useful insights via an intuitive interface. Water use was optimized and crop development was encouraged by automated irrigation systems that modified watering schedules in response to soil moisture content and meteorological predictions.",
        coverUrl: I4,

    },


    ]



    return (
        <>
            <Header />
            <IOTHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                IoT Development Services
            </Typography><br />
            <WebServices teachers={IOTServe} />
            <IOTprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Discuss /><br /><br /><br /><br />
            <MarketingFeaturedPosts posts={IOTposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}