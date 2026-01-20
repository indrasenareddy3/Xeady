import { Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import DA3 from 'src/assets/data/Images2/DA3.jpg';
import DA2 from 'src/assets/data/Images2/DA2.jpg';
import ML4 from 'src/assets/data/Images2/ML4.jpg';
import ML3 from 'src/assets/data/Images2/ML3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import AIHero from "../../AI Components/AIHero";
import AICases from "../../AI Components/AICases";
import AIprocess from "../../AI Components/AIprocess";
import WebServices from "../../Web Components/WebServices";

export default function AIView() {


    const AIServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/16798/16798535.png",
            name: "GenAI Development Services",
            role: "Using the most recent advancements in AI and ML technology, GenAI Development Services creates solutions specifically designed to meet your requirements. With our experience in genetic algorithms and evolutionary computing, enjoy growth driven by innovation.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Custom AI and ML Software Development",
            role: "Develop custom AI and ML software to grow your company. customized solutions that improve decision-making, streamline processes, and open up new avenues. Today, take use of intelligent automation's power.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "AI and ML Integration",
            role: "Improve the functionality and efficiency of your current systems by seamlessly integrating AI and ML. Our integration services help you realize the full potential of your data-driven strategy by streamlining procedures and generating insights.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Voice Recognition and Processing",
            role: "Boost your apps with voice processing and recognition. Our AI and ML technologies transform user experiences across a range of platforms and industries by enabling voice commands, transcription, and natural language understanding.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Robotic Process Automation (RPA) with AI",
            role: "Unleash the potential of AI-infused robotic process automation (RPA). Use intelligent automation solutions that are suited to your company's needs to automate tedious processes, streamline workflows, and increase productivity.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Computer Vision Services",
            role: "Utilizing Computer Vision Services will improve your apps. Unlock new opportunities for automation and innovation by utilizing AI and ML to enable object identification, pattern recognition, and image and video analysis.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Data Science Consulting",
            role: "Make data-driven choices by utilizing our services for Data Science Consulting. We enable businesses to gain insightful knowledge and streamline processes for long-term success through predictive analytics and data visualization.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "AI-Driven Business Intelligence",
            role: "AI-Driven Business Intelligence can help you uncover valuable insights and inform strategic decisions. Our products use cutting-edge algorithms to understand data, identify patterns, and enable wise choices that will lead to corporate expansion.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "AI and ML Consulting",
            role: "Make sense of the intricacies of AI and ML by using professional consulting. Our consultants offer customized help to optimize the value of these disruptive technologies, from strategy development to execution.",
            ratingNumber: "Learn more",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Deep Learning Solutions",
            role: "Explore Deep Learning Solutions' potential. We provide state-of-the-art AI models for tasks like image identification, natural language processing, and more, ranging from neural network topologies to sophisticated algorithms.",
            ratingNumber: "Learn more",
        },
        {
            id: "12",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11861/11861533.png",
            name: "Natural Language Processing (NLP) Services",
            role: "Invest in Natural Language Processing (NLP) Services to improve your apps. Through the use of artificial intelligence (AI), our solutions facilitate the development of chatbots, text analysis, sentiment analysis, language translation, and improved user experiences.",
            ratingNumber: "Learn more",
        },
        {
            id: "13",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11449/11449999.png",
            name: "AI and ML Cloud Services",
            role: "Cloud services for AI and ML can speed up innovation. Develop, implement, and maintain intelligent applications with efficiency by utilizing scalable cloud infrastructure and cutting-edge algorithms, which will increase agility and reduce costs.",
            ratingNumber: "Learn more",
        },
    ]


    const AIposts = [{
        id: 1,
        title: " Fraud Detection in Financial Services ",
        description: "To evaluate transaction data and identify fraudulent tendencies in real-time, we implemented sophisticated AI and ML models. In order to reduce false positives and increase detection accuracy, the models were trained to adjust to changing fraud techniques.",
        coverUrl: DA3,

    },
    {
        id: 2,
        title: "Predictive Maintenance in Manufacturing ",
        description: "Our system, which examined sensor data to anticipate equipment breakdowns before they happened, was created using AI and ML algorithms. Proactive maintenance measures were proposed by the system, which also offered real time insights.",
        coverUrl: DA2,

    },
    {
        id: 3,
        title: "Retail Optimization",
        description: "We created a recommendation engine to provide clients with personalized product recommendations based on their browsing and purchase history by utilizing AI and ML Development Services. We also put demand forecasting methods into practice to reduce stockouts and maximize inventory management.",
        coverUrl: ML3,

    },
    {
        id: 4,
        title: "Personalized Healthcare Recommendations",
        description: "We created a healthcare recommendation system using AI and ML approaches that customized treatment regimens for specific patients by examining patient data, medical histories, and treatment outcomes. The system also offered suggestions for preventative healthcare actions.",
        coverUrl: ML4,

    },

    ]


    return (
        <>
            <Header />
            <AIHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Typography variant="h2" sx={{ textAlign: "center", marginTop: "4rem" }}>
                    Our Artificial Intelligence (AI) and Machine Learning (ML) Services
                </Typography>
            </Container><br />
            <WebServices teachers={AIServe} />
            <AIprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <AICases />
            <MarketingFeaturedPosts posts={AIposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}