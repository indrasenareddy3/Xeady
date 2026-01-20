import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import V2 from 'src/assets/data/Images2/V2.jpg';
import V3 from 'src/assets/data/Images2/V3.jpg';
import V1 from 'src/assets/data/Images2/V1.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import VueFaqs from "./VueFaqs";
import WhyRe from "../../Retail Components/WhyRe";
import WebServices from "../../Web Components/WebServices";
import VueHero from "../Frontend Section Components/VueHero";
import Vueprocess from "../Frontend Section Components/Vueprocess";



export default function VueView() {

    const VueServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Vue.js Custom Development",
            role: "Our developers use Vue.js to create custom solutions that are suited to your particular requirements. Leverage their skills for unmatched performance and flawless user experiences on anything from dynamic user interfaces to complex web apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Interactive Dashboards",
            role: "Intuitive dashboards with smooth navigation and real-time analytics are the specialty of our Vue.js engineers. Dynamic charts, filters, and user-friendly interfaces can help you make better decisions by enhancing your data visualization.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Vue.js Upgradation & Migration",
            role: "Take advantage of our Vue.js developers' experience to execute upgrades and migrations with ease. Ensure seamless transitions and improved speed when upgrading to the most recent version of Vue.js or moving from another framework.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Single-Page App Development",
            role: "Our Vue.js engineers are skilled at creating dynamic SPAs (single-page apps) that offer smooth user experiences. Use our Vue.js programming experience to improve your online presence with features like real-time updates and straightforward navigation.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Vue.js eCommerce Development",
            role: "Our engineers specialize in creating reliable eCommerce solutions by utilizing Vue.js. Enhance your online business with incredible customer experiences and smooth functioning, from user-friendly product catalogs to safe payment systems.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Vue.js Maintenance & Support",
            role: "To guarantee the smooth running of your applications, our Vue.js developers offer thorough maintenance and support services. For continuous functionality, depend on our experience with bug fixes and speed improvements.",
            ratingNumber: "Learn more",
        },



    ]

    const Vposts = [{
        id: 1,
        title: "Enterprise Application Development ",
        description: "Their hiring of a dedicated group of Vue.js engineers was made possible via our platform. Utilizing Vue.js for the frontend and integrating with backend services, the developers closely collaborated with the client's internal teams to design and implement the application.",
        coverUrl: V1,

    },
    {
        id: 2,
        title: "Startup Acceleration",
        description: "In collaboration with us, they hired committed Vue.js developers who initiated work on the prototype as soon as they understood the startup's needs. We were able to increase the staff as needed during crucial development periods for the startup thanks to our flexible hiring methodology.",
        coverUrl: V2,

    },
    {
        id: 3,
        title: " Gaming Application Enhancement",
        description: "From our platform, the business employed specialized Vue.js developers. The developers enhanced the user interface, added new features, and improved the application's performance in concert with the client's game designers and developers.",
        coverUrl: V3,

    },

    ]


    return (
        <>
            <Header />
            <VueHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Vue.js Developer&apos;s Expertise
                </Typography>


            </Stack><br />
            <WebServices teachers={VueServe} />
            <Vueprocess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated Vue.js Developers from Us</Typography>
            </Container>
            <WhyRe />
            <MarketingFeaturedPosts posts={Vposts} />
            <VueFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />

        </>
    )
}