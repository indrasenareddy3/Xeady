import { Stack, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import AW1 from 'src/assets/data/Images2/AW1.jpg';
import AW2 from 'src/assets/data/Images2/AW2.jpg';
import AW3 from 'src/assets/data/Images2/AW3.jpg';

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";

import AWSHero from "./AWSHero";
import AWSFaqs from "./AWSFaqs";
import AWStools from "./AWStools";
import AWSprocess from "./AWSprocess";
import AWSprocess2 from "./AWSprocess2";
import WebServices from "../../Web Components/WebServices";


export default function AWSview() {
    const AWSserve = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "AWS DevOps Consulting Services",
            role: "Our AWS engineers are exceptional at offering DevOps consultancy; they excel in automating infrastructure, CI/CD pipelines, optimizing cloud architecture, adhering to best practices for security, and controlling costs. This ensures scalable, efficient, and secure cloud solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "AWS DevOps Migration Services",
            role: "With experience in infrastructure automation, continuous integration and delivery (CI/CD) pipelines, security, and cost optimization for scalable and effective cloud environments, our AWS experts specialize in DevOps migration, guaranteeing smooth transfers to AWS.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "AWS DevOps CI/CD Services",
            role: "In order to ensure quick, dependable, and scalable software delivery in cloud environments, our AWS engineers are experts in DevOps CI/CD services, pipeline automation, testing integration, and application deployment.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "AWS DevOps Infrastructure Automation",
            role: "Our Amazon engineers are experts at automating infrastructure. They use Terraform and CloudFormation to effectively provision, manage, and optimize cloud resources, resulting in scalable, secure, and dependable AWS environments.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "AWS DevOps Containerization Services",
            role: "Scalability, efficiency, and dependability in AWS cloud environments are guaranteed by our AWS experts that specialize in containerization services. They do this by using Docker and Kubernetes to orchestrate and manage containerized apps.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "AWS DevOps Release Management",
            role: "Our AWS engineers are skilled in automating testing, coordinating smooth deployment pipelines, managing software releases, and guaranteeing continuous software delivery, all of which enable dependable and effective releases in AWS cloud settings.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "AWS Cloud Automation Services",
            role: "Our AWS engineers are experts at cloud automation services; they use cutting-edge technologies and procedures to automate activities like deployment, configuration management, and infrastructure provisioning. This ensures that AWS environments are reliable, efficient, and scalable.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "AWS DevOps Managed Services",
            role: "Specialized in managed DevOps services, our AWS experts offer thorough infrastructure, CI/CD pipeline, security, and optimization assistance, guaranteeing clients' AWS environments operate smoothly and scale as needed.",
            ratingNumber: "Learn more",
        },



    ]

    const AWSposts = [{
        id: 1,
        title: "Financial Services Security Enhancement ",
        description: "AWS developers have deployed many security services, such as Amazon GuardDuty, AWS Key Management Service (KMS), and AWS Identity and Access Management (IAM). Regular compliance inspections and security audits were also carried out by them.",
        coverUrl: AW1,

    },
    {
        id: 2,
        title: " Healthcare Data Management",
        description: "AWS engineers used AWS Lambda for scalable data processing and Amazon RDS for safe database storage when designing and implementing a data management system. Additionally, they configured AWS WAF and Shield for improved security.",
        coverUrl: AW2,

    },
    {
        id: 3,
        title: "Global Retail Chain Migration",
        description: "AWS engineers used services including AWS Lambda for serverless computing, Amazon S3 for storage, and AWS Database Migration Service (DMS) for seamless database migration to plan and carry out a phased migration to AWS.",
        coverUrl: AW3,

    },

    ]

    return (
        <>
            <Header />
            <AWSHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our AWS Engineer&apos;s Expertise
                </Typography>

            </Stack><br />
            <WebServices teachers={AWSserve} />
            <AWStools />
            <AWSprocess />
            {/* <Price plans={_pricingMarketing2} /> */}
            <AWSprocess2 />
            <MarketingFeaturedPosts posts={AWSposts} />
            <AWSFaqs />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}