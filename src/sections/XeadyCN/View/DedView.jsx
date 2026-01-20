import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import D3 from 'src/assets/data/Images2/D3.jpg';
import D1 from 'src/assets/data/Images2/D1.jpg';
import D2 from 'src/assets/data/Images2/D2.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Why from "../HireTeam Components/Why";
import DedAdv from "../Ded Components/DedAdv";
import DedAdv1 from "../Ded Components/DedAdv1";
import DedHero from "../Ded Components/DedHero";
import DedFaqs from "../Ded Components/DedFaqs";
import DedSteps from "../Ded Components/DedSteps";
import DedWorks from "./Prod Components/DedWorks";
import WebServices from "../Web Components/WebServices";

export default function DedView() {
    const DedServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Web Development",
            role: "Unlock the possibilities of digital media with skilled web development. We bring your online vision to life with eye-catching design and flawless functioning.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4368/4368389.png",
            name: "Software Development",
            role: "Enhance your online presence with customized software. We provide your company with innovative and efficient solutions from conception to implementation.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5680/5680565.png",
            name: "DevOps & Cloud",
            role: "Use DevOps knowledge to streamline your software delivery pipeline. For increased efficiency and innovation, development and operations should be seamlessly integrated",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5738/5738077.png",
            name: "Mobile App Development",
            role: "Create dynamic mobile experiences by transforming your ideas. By enabling your presence in the palm of your users' hands, our proficiency in mobile app development fosters creativity and interaction.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Front-end Development",
            role: "Boost your online visibility by utilizing our front-end development services. Our specialty is creating aesthetically pleasing and user-friendly user interfaces that work flawlessly and are responsive on all platforms.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/5675/5675005.png",
            name: "Blockchain Development",
            role: "Leading the way in blockchain development for the future. Our knowledge opens up new possibilities for decentralized solutions, promoting efficiency, security, and transparency in a variety of sectors.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/16318/16318927.png",
            name: "Backend Development",
            role: "Our backend development services can help you unleash the potential of your digital infrastructure. To support the functionality and performance of your applications, we specialize in creating dependable, scalable, and secure server-side solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1991/1991155.png",
            name: "UI & UX Design",
            role: "Improve user experiences by using outstanding UI/UX design. Our interfaces are designed to attract, engage, and delight consumers on a variety of digital platforms by fusing creativity with practicality.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4381/4381727.png",
            name: "Quality Assurance and Testing",
            role: "Ensuring digital experiences are faultless by means of thorough testing and quality assurance. We carefully consider each factor to ensure peak performance and user happiness.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11333/11333198.png",
            name: "Full Stack Development",
            role: "With our complete stack development services, your digital projects will be elevated. We create complete solutions that are suited to your demands, from front-end interfaces to back-end systems, guaranteeing smooth operation and peak performance.",
            ratingNumber: "Learn more",
        },


    ]

    const mrketingposts = [{
        id: 1,
        title: "JXT - How a Dedicated Team Developed 500+ Websites Within Just 5 Years",
        description: "More than 500 websites were delivered by JXT in just 5 years thanks to the hard work and devotion of a diligent and committed remote workforce at Uplers. Nowadays, JXT leads Australia's recruiters in terms of digital marketing solutions. Since using the dedicated approach, JXT has been able to grow its company and is currently doing so in the USA, UK, and Canada.",
        coverUrl: D1,

    },
    {
        id: 2,
        title: "Elite Mobile - How a Dedicated Team Helped Expand Business",
        description: "The group configured local development solutions, a QA server, and numerous developer logins for testing. Furthermore, the committed group also managed the site's live server maintenance. Everything, including setting up IIS for.Net applications, signing documents, PDFs, barcodes, and keeping room for the application's papers. In addition, the team was able to schedule some regular work for Elite Mobile by using task management software.",
        coverUrl: D2,

    },
    {
        id: 3,
        title: "Weight Watchers - How Uplers Helps Build 60+ Email Templates for WW every Month",
        description: "Uplers deployed a committed remote team that included email developers, a campaign manager, a Salesforce specialist, a QA specialist, and someone who was accessible around-the-clock to support the team. WW and Uplers' two-way cooperation has expanded many times over, and Uplers is now a committed partner for all of WW's email production needs.",
        coverUrl: D3,

    },
    {
        id: 4,
        title: "Repeat Booking - Turning a Startup into a Success Story",
        description: "In order to manage a high volume of customers and transactions, Repeat Booking set out to create a reliable and scalable booking system.The committed staff at Uplers collaborated extensively with Repeat Booking to create a unique booking system that satisfied their unique requirements. To guarantee the system's scalability and dependability, the team employed continuous integration and agile development approaches.",
        coverUrl: "https://i0.wp.com/www.mime.asia/wp-content/uploads/2019/12/11b.jpg?fit=1100%2C619&ssl=1",

    },

    ]


    return (
        <>
            <Header />
            <DedHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                Dedicated Offshore Software Development Services
            </Typography><br />
            <WebServices teachers={DedServe} />
            <DedSteps />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Team from Us</Typography>
            </Container>
            <Why />
            <MarketingFeaturedPosts posts={mrketingposts} />
            <Container sx={{ marginTop: "3rem" }}>
                <Typography variant="h2" sx={{ textAlign: "center" }}>
                    Your ideal choice, whether you need just any one talent or a full-cycle development team
                </Typography>
            </Container><br /><br /><br />
            <DedWorks />
            <Container>
                <Stack
                    spacing={3}
                    sx={{

                        mb: { xs: 8, md: 5 },
                        mx: { xs: 'auto', md: 'unset' },
                        marginTop: "-6rem"

                    }}
                >

                    <Typography variant="h2" sx={{ textAlign: "center" }}>Advantages of a Dedicated
                        Development Team</Typography>

                    <Typography sx={{ color: 'text.secondary', textAlign: "center", fontSize: "19px", fontFamily: "sans-serif" }}>
                        Discover the Benefits of a Dedicated Development Team for Smooth Collaboration and Outstanding Outcomes to Unlock Your Development Potential.
                    </Typography>
                    <br />
                </Stack>
            </Container>
            <Container sx={{ marginTop: "-7rem" }}>
                <DedAdv />
                <DedAdv1 />
            </Container>
            <DedFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />


        </>
    )
}