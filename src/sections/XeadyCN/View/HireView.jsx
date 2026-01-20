import { Container, Typography } from "@mui/material";

import Footer from "src/layouts/main/footer";
import Header from "src/layouts/main/header";
import { _brandsColor, _testimonials } from "src/_mock";

import CareerOurClients from "src/sections/_career/career-our-clients";
import TravelTestimonial from "src/sections/_travel/testimonial/travel-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import MarketingServicesHowItWork from "src/sections/_marketing/services/marketing-services-how-it-work";

import Why from "../HireTeam Components/Why";
import HireCover from "../HireTeam Components/HireCover";
import CategoryHotNew from "../HomeComponents/CategoryHotNew";


export default function HireView() {

    // const ICONS = [
    //     'https://www.capitalnumbers.com/images/svg_logos/technology/python.svg',
    //     '/assets/icons/ic_marketing_bullhorn.svg',
    //     '/assets/icons/ic_creativity.svg',
    //     '/assets/icons/ic_web_programming.svg',
    //     '/assets/icons/ic_chip.svg',
    //     '/assets/icons/ic_customer_service.svg',
    //     '/assets/icons/ic_stethoscope.svg',
    //     '/assets/icons/ic_banking.svg',
    // ];
    const Backend = [
        {
            id: 1,
            icon: "https://img.icons8.com/?size=50&id=12584&format=png",
            name: "Python",

        },
        {
            id: 2,
            icon: "https://img.icons8.com/?size=64&id=54777&format=png",
            name: "PHP",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=XPdRFanRZtNK&format=png",
            name: "DJango",

        },
        {
            id: 4,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-node-js-3445765-2878691.png?f=webp&w=256",
            name: "Node.js",

        },
        {
            id: 5,
            icon: "https://cdn-icons-png.flaticon.com/128/14195/14195589.png",
            name: "Microsoft .Net",

        },
        {
            id: 6,
            icon: "https://img.icons8.com/?size=50&id=114956&format=png",
            name: "Laravel",

        },
        {
            id: 7,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-social-249-96764.png?f=webp&w=256",
            name: "CodeIgniter",

        },
        {
            id: 8,
            icon: "https://img.icons8.com/?size=48&id=78295&format=png",
            name: "Symfony",

        }

    ]

    const FrontIcons = [
        {
            id: 1,
            icon: "https://cdn-icons-png.flaticon.com/128/1126/1126012.png",
            name: "React.js",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/premium/png-512-thumb/vue-js-11217526-9200530.png?f=webp&w=256",
            name: "Vue.js",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=36387&format=png",
            name: "Angular",

        },
        {
            id: 4,
            icon: "https://www.capitalnumbers.com/images/svg_logos/technology/codeigniter.svg",
            name: "Mean Stack",

        },

    ]

    const Ecom = [
        {
            id: 1,
            icon: "https://img.icons8.com/?size=50&id=EjcMMRAcoXcq&format=png",
            name: "Magento",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-social-97-95458.png?f=webp&w=256",
            name: "Woo Commerce",

        },
        {
            id: 3,
            icon: "https://img.icons8.com/?size=50&id=PIkrB3sbBDNs&format=png",
            name: "Shopify",

        },
        {
            id: 4,
            icon: "https://cdn-icons-png.flaticon.com/128/15452/15452856.png",
            name: "Drupal",

        }


    ]

    const Mobility = [
        {
            id: 1,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-logo-43-95447.png?f=webp&w=256",
            name: "IOS",

        },
        {
            id: 2,
            icon: "https://cdn.iconscout.com/icon/free/png-512/free-android-201-675171.png?f=webp&w=256",
            name: "Android",

        },
        {
            id: 3,
            icon: "https://cdn-icons-png.flaticon.com/128/1126/1126012.png",
            name: "React Native",

        },
        {
            id: 4,
            icon: "https://cdn-icons-png.flaticon.com/128/772/772897.png",
            name: "Ionic",

        }


    ]
    return (
        <>
            <Header />
            <HireCover />
            <CareerOurClients brands={_brandsColor} />
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
                Backend
            </Typography><br />
            <CategoryHotNew categories={Backend} />
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
                Frontend
            </Typography><br />
            <CategoryHotNew categories={FrontIcons} />
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
                Ecommerce
            </Typography><br />
            <CategoryHotNew categories={Ecom} />
            <Typography variant="h2" sx={{ textAlign: 'center' }}>
                Mobility

            </Typography><br />
            <CategoryHotNew categories={Mobility} />
            <Container>
                <Typography variant="h2" sx={{ textAlign: 'center', marginBottom: "6rem" }}>
                    Your ideal choice, whether you need just any one talent or a full-cycle development team
                </Typography>
            </Container>
            <MarketingServicesHowItWork />
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center", marginTop: "-5rem" }}>Why Hire Dedicated Developers from Us</Typography>
            </Container>
            <Why />
            <TravelTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}