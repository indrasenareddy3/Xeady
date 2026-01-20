import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import Why from "../HireTeam Components/Why";
import DevHero from "../Dev Components/DevHero";
import DevFaqs from "../Dev Components/DevFaqs";
import DevStack from "../Dev Components/DevStack";
import DevProcess from "../Dev Components/DevProcess";
import WebServices from "../Web Components/WebServices";

export default function DevOps() {

    const DevServe = [
        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4098/4098074.png",
            name: "Continuous Integration",
            role: "Our DevOps Consulting relies heavily on continuous integration. Automating code integration provides smoother, more effective development processes by accelerating software delivery and detecting issues early. Together, let's optimize for success.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1780/1780520.png",
            name: "Environment Configuration",
            role: "Optimizing infrastructure setup for smooth deployments is the fundamental component of our DevOps consulting, which is environment configuration. For seamless software delivery and operations, we customize environments to improve scalability, performance, and reliability.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1350/1350829.png",
            name: "DevOps Consulting",
            role: "Put our DevOps Consulting to work and transform your operations. By implementing best practices, streamlining procedures, and streamlining workflows, we can deploy software seamlessly and spur corporate success.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6656/6656225.png",
            name: "End-to-end Testing",
            role: "Completely Our DevOps Consulting includes testing as a critical component to guarantee software quality and dependability throughout the development lifecycle. We employ thorough testing techniques to provide reliable solutions that go above and beyond.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://img.icons8.com/?size=50&id=2478&format=png",
            name: "Automatic Deployment",
            role: "As a key component of our DevOps Consulting, automatic deployment guarantees consistency across environments and speeds up software delivery. For dependable and quick deployments, we put automated pipelines into place that increase productivity and decrease human error.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/4176/4176903.png",
            name: "Analysis & Evaluation",
            role: "Software delivery is expedited with Automatic Deployment, a pillar of our DevOps Consulting. We provide automated pipelines that guarantee quick, dependable deployments, increasing productivity and lowering human error for flawless operations.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1077/1077198.png",
            name: "Maintenance & Monitoring",
            role: "Maintaining and monitoring systems guarantees optimal performance and is at the heart of our DevOps consulting. To find problems early and keep your systems operating efficiently, we put in place proactive maintenance plans and reliable monitoring tools.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/948/948250.png",
            name: "Support Solutions",
            role: "One of the most important components of DevOps consulting is our support solutions, which offer continuous help for system optimization. We make sure that everything runs smoothly for long-term success, from performance optimization to troubleshooting.",
            ratingNumber: "Learn more",
        },


    ]


    const mrketingposts1 = [{
        id: 1,
        title: "Boosting E-commerce Performance and Scalability with DevOps",
        description: "Scaling problems during periods of high traffic negatively impacted both revenue and user experience on an e-commerce platform. A microservices architecture replaced a monolithic one with the assistance of DevOps consultants. Automated scaling was made possible through the use of Kubernetes for container orchestration and Docker for containerization. This method increased income and user pleasure by improving infrastructure resilience, scalability, and performance.",
        coverUrl: "https://k21academy.com/wp-content/uploads/2024/01/DevoPs-in-Ecommerce-blog.webp",

    },
    {
        id: 2,
        title: "Reducing Downtime and Speeding Up Deployment in Financial Services with DevOps",
        description: "A financial services organization experienced sluggish software releases and frequent outages. They hired DevOps consulting services to address this. They incorporated automated testing, utilized Terraform for consistent cloud infrastructure, and put CI/CD pipelines into practice using Jenkins. Real-time insights were offered via monitoring tools such as Grafana and Prometheus. These modifications shortened deployment times by fifty percent, decreased downtime by thirty percent, and enhanced teamwork.",
        coverUrl: "https://www.preemptive.com/wp-content/uploads/2023/11/DevOps-in-Financial-Services.png",

    },



    ]

    return (
        <>
            <Header /><br /><br /><br />
            <DevHero />
            <Typography variant="h2" sx={{ mb: 5, textAlign: "center", marginTop: "4rem" }}>
                DevOps Consulting Services
            </Typography>
            <WebServices teachers={DevServe} /><br /><br />
            <Container>
                <Stack sx={{ textAlign: "center" }} spacing={2}>
                    <Typography variant="h2">
                        DevOps Stack
                    </Typography>
                    <Typography variant="body" sx={{ fontSize: "19px", color: "text.secondary" }}>
                        Use our DevOps Stack services to realize the full potential of your operations. Our all-inclusive solutions for optimized operations and quickened
                        creativity range from automation to infrastructure enhancement.
                    </Typography>
                </Stack>
            </Container>
            <DevStack />

            <DevProcess />
            {/* <Price plans={_pricingMarketing2} /><br /><br /><br /><br /><br /> */}
            <Container>
                <Typography variant="h2" sx={{ marginBottom: "5rem", textAlign: "center" }}>Why Hire Dedicated DevOps Developers from Us</Typography>
            </Container>
            <Why />
            <MarketingFeaturedPosts posts={mrketingposts1} />
            <DevFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}