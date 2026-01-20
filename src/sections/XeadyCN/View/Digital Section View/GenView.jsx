import { Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import G1 from 'src/assets/data/Images2/G1.jpg';
import G4 from 'src/assets/data/Images2/G4.jpg';
import G2 from 'src/assets/data/Images2/G2.jpg';
import G3 from 'src/assets/data/Images2/G3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import GenHero from "../../Gen Components/GenHero";
import GenCases from "../../Gen Components/GenCases";
import Genprocess from "../../Gen Components/Genprocess";
import WebServices from "../../Web Components/WebServices";



export default function GenView() {


    const GenServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "AI-Powered Content Creation",
            role: "Take content creation to a new level with our AI-Powered Content Creation services. Streamline processes, automate creation, customize suggestions, and let creativity run wild to achieve unmatched productivity and inventiveness in digital storytelling.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Innovative Image and Graphic Design",
            role: "With the help of our generative AI development services for graphic and image design, unleash your creativity. Visual content creation for compelling digital storytelling is revolutionized by automated generation, tailored recommendations, and optimized workflows.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "AI in Music Production",
            role: "Use Our Generative AI Development Services to enhance your music production. Boost imagination, automate writing, improve arrangements. specialized fixes for avant-garde soundscapes. Discover the countless possibilities in rhythm, melody, and harmony.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Voice Synthesis and Text-to-Speech (TTS)",
            role: "We provide text-to-speech and sophisticated voice synthesis so that your text can be converted into audio that sounds natural. Add realistic voices to your applications to improve them.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Advanced Video Generation and Editing",
            role: "Make beautiful, high-quality videos automatically by using our AI-powered video production and editing tools. Simplify the method by which you create video content.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Multilingual Translation Services",
            role: "Use our AI-powered services to translate between languages with ease. With accurate and effective translation services, you can easily overcome language barriers and increase your global reach.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "AI for Dynamic Game Development",
            role: "Improve gameplay, character interactions, and world-building with our AI solutions for dynamic game creation. Intuitive, flexible gaming systems and surroundings can enhance player experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Personalized Recommendation Engines",
            role: "Use our AI-powered recommendation engines to enhance your apps. Provide consumers with tailored, relevant recommendations to increase interaction, conversion, and customer happiness.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Automated Data Analysis and Visualization",
            role: "Discover insights, spot trends, and present data in engrossing, understandable ways by utilizing our AI-powered data analysis and visualization tools. Simplify the way you make decisions.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Intelligent Chatbots and Virtual Assistants",
            role: "Improve client interactions with our chatbots and virtual assistants powered by AI. With intelligent conversational interfaces, you can boost user engagement, expedite procedures, and offer individualized help.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11861/11861533.png",
            name: "Custom AI Model Development",
            role: "Optimize your company with customized AI models. We provide custom solutions to match your specific demands and spur innovation, ranging from image recognition to predictive analytics.",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11449/11449999.png",
            name: "AI Model Performance and Maintenance",
            role: "Our maintenance services will guarantee that your AI model performs at its best. To maximize the impact of our models, we continuously monitor, optimize, and update them to maintain their relevance, accuracy, and efficiency.",
            ratingNumber: "Learn more",
        },
    ]

    const AIposts = [{
        id: 1,
        title: "Financial Forecasting for Investment Firm ",
        description: "A Generative AI model specifically designed for financial forecasting was created by us. For precise financial scenario prediction, this model used historical data, current market movements, and a number of economic variables. The company was able to make more strategic and well-informed investment decisions because to the AI system's use of cutting-edge machine learning algorithms, which produced precise forecasts and useful insights. In just the first year, the firm's returns increased by 15% as a consequence of improving its capacity to manage market volatility and improve its investment portfolio.",
        coverUrl:G3,

    },
    {
        id: 2,
        title: "Medical Imaging Enhancement for Healthcare Provider ",
        description: "Modern Generative AI technology was put into place by our team to improve medical imaging procedures. By applying deep learning techniques, the AI was able to greatly improve image clarity and diagnosis accuracy by producing high-resolution images from low-quality scans. Furthermore, the system demonstrated increased precision in identifying anomalies and possible health problems. This technology improved patient outcomes by reducing diagnostic errors by 20% and speeding up the imaging process, which enables medical personnel to diagnose patients more quickly and accurately.",
        coverUrl: G2,

    },
    {
        id: 3,
        title: "Personalized Marketing Campaigns for E-Commerce Platform",
        description: "We used a generative artificial intelligence system (AI) to examine a ton of consumer data, such as browsing patterns, past purchases, and preferences. For every user, the AI system produced customized marketing content and suggested products based on their needs. The e-commerce platform was able to create marketing campaigns that were very relevant and engaging by using machine learning algorithms to identify patterns and trends. The platform's overall sales performance was considerably enhanced by this tailored strategy, which resulted in a 30% increase in client engagement and a 25% increase in conversion rates.",
        coverUrl: G1,

    },
    {
        id: 4,
        title: "Virtual Try-On Feature for Fashion Retailer",
        description: "For the apparel retailer, we developed a cutting-edge Generative AI-powered virtual try-on function. Customers could see how clothes would fit them without having to try them on thanks to this technology. With the use of cutting-edge augmented reality (AR) and computer vision technology, the AI system offered a realistic and engaging shopping experience. Customers' trust in their purchase decisions increased when they could see how various sizes, colors, and designs fit their bodies. Due to the increased likelihood that customers would purchase things that suited their requirements and preferences, this innovation not only raised customer satisfaction but also decreased return rates by 18%.",
        coverUrl: G4,

    },

    ]

    const GenPrice = [
        {

            price: 'Banking and Finance',
            icon: 'https://cdn-icons-png.flaticon.com/128/3635/3635987.png',

            options: ['Security measures can be strengthened by using generative AI models, which can recognize odd patterns and anticipate fraudulent activity. ',
                'Chatbots powered by AI offer round-the-clock support, effectively managing inquiries and transactions. ',
                'AI creates scenarios to foretell risks and market trends, assisting in the making of better investing choices.',
                "Algorithms evaluate user input to provide customized portfolio management and financial recommendations."],
        },
        {

            price: 'Healthcare',
            icon: 'https://cdn-icons-png.flaticon.com/128/687/687529.png',

            options: [
                'By speeding up the process of finding new medication candidates, generative AI lowers the time and expense required to introduce novel medicines to the market.',
                'By creating sharp images from scans, AI improves diagnosis accuracy and helps identify diseases early. ',
                'In order to improve results, AI systems create individualized treatment programs and track patient progress.',
                'Helps healthcare workers concentrate more on patient care by automating repetitive administrative procedures. ',
            ],
        },
        {

            price: 'Retail/eCommerce',
            icon: 'https://cdn-icons-png.flaticon.com/128/3176/3176260.png',

            options: ['Artificial intelligence (AI) uses consumer behavior analysis to provide tailored product recommendations that increase sales and satisfy customers.',
                'Stock levels are optimized using predictive models, which also lessen overstock and stockouts. ',
                'Virtual try-on features driven by AI improve e-commerce by enabling consumers to view things as they would appear on them.',
                "Enables customized marketing strategies by producing comprehensive client profiles and insights."],
        },
        {

            price: 'Marketing',
            icon: 'https://cdn-icons-png.flaticon.com/128/1077/1077221.png',

            options: [
                'AI saves time and resources by producing high-quality content, such as social media updates and blog pieces. ',
                'Ad performance is analyzed by AI, which then creates optimized ad variations to increase engagement and ROI. ',
                'More precise audience segmentation is made possible by AI-driven analysis, enabling highly focused marketing initiatives.',
                'Enhances relevance and efficacy of marketing initiatives by customizing them according to customer data. ',
            ],
        },

    ];



    return (
        <>
            <Header />
            <GenHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                Our Generative AI Development Services
            </Typography>
            <WebServices teachers={GenServe} />
            <Genprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <GenCases plans={GenPrice} />
            <MarketingFeaturedPosts posts={AIposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}