import { Stack, Container, Typography } from "@mui/material";

import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import CL1 from 'src/assets/data/Images2/CL1.jpg';
import CL2 from 'src/assets/data/Images2/CL2.jpg';
import CL3 from 'src/assets/data/Images2/CL3.jpg';
import CL4 from 'src/assets/data/Images2/CL4.jpg';
import { _testimonials, _coursesByCategories } from "src/_mock";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import ElearningLandingCategories from "src/sections/_elearning/landing/elearning-landing-categories";

import Discuss from "../../Engage Components/Discuss";
import Cloudsol from "../../Cloud Components/Cloudsol";
import CloudWork from "../../Cloud Components/CloudWork";
import CloudHero from "../../Cloud Components/CloudHero";
import WebServices from "../../Web Components/WebServices";
import CloudDomain from "../../Cloud Components/CloudDomain";
import Cloudplatform from "../../Cloud Components/Cloudplatform";


export default function CloudView() {
    const CloudServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Cloud Application Development",
            role: "Use apps that are specifically created for the cloud to grow your company. We create creative solutions that boost productivity and growth for your company by utilizing the flexibility and scalability of cloud computing.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Cloud Migration",
            role: "Utilizing our experience, move your data and apps to the cloud seamlessly. We guarantee less interference, more scalability, and peak performance for your company's operations with our all-inclusive migration plan.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Cloud Microservices Architecture",
            role: "Build reliable, modular cloud-based apps by utilizing the scalability and agility of microservices. Fast development, deployment, and scaling are made possible by our design, which guarantees top performance and adaptability to your company's demands.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Cloud Integration",
            role: "With the help of our cloud integration solutions, you can easily link various systems and apps throughout your company. Increase productivity and efficiency by streamlining processes, facilitating data interchange, and strengthening teamwork.",
            ratingNumber: "Learn more",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Cloud Security",
            role: "Take advantage of our all-inclusive security solutions to safeguard your cloud-based apps and data. Your assets' confidentiality, integrity, and availability are guaranteed by us, starting with encryption, access control, threat detection, and compliance.",
            ratingNumber: "Learn more",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "DevOps",
            role: "Adopt a cooperative strategy for software development and implementation by utilizing our DevOps services. Improve communication between the development and operations teams, automate processes, and release high-caliber applications more quickly.",
            ratingNumber: "Learn more",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "Cloud App Containerization",
            role: "Utilize container technology's strength to simplify cloud application deployment and management. Your cloud-based apps will operate more efficiently, scalably, and portable thanks to our containerization technologies.",
            ratingNumber: "Learn more",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Cloud App Backup",
            role: "Our reliable backup options let you guarantee the security and accessibility of your cloud-based data and apps. Using automated backup procedures, you can prevent data loss, reduce downtime, and keep company going.",
            ratingNumber: "Learn more",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Cloud Monitoring & Support",
            role: "Real-time monitoring of the functionality and health of your cloud-based apps is possible, and you can get proactive support to quickly fix problems. Make sure you have maximum dependability, scalability, and uptime with our all-inclusive monitoring solutions.",
            ratingNumber: "Learn more",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Cloud Consulting",
            role: "Take advantage of our experience to create and execute cloud plans that meet your company's objectives. We offer help to optimize the advantages of cloud technology, ranging from cloud migration to architecture design.",
            ratingNumber: "Learn more",
        },


    ]

    const CloudDep = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9252/9252799.png",
            name: "Private Cloud",
            role: "Implement cloud infrastructure specifically for your company, on-site or in a dedicated environment, to provide better security, control, and personalization.",
            ratingNumber: "Learn more",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/16867/16867112.png",
            name: "Public Cloud",
            role: "Make use of third-party cloud service providers' resources to host your data and apps in a shared environment that offers affordability, scalability, and flexibility.",
            ratingNumber: "Learn more",
        },
        {
            id: "3",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1934/1934941.png",
            name: " Hybrid Cloud",
            role: "To fully benefit from both public and private cloud environments, combine them. This will allow for flexible workload distribution, seamless data mobility, and meeting a range of business objectives.",
            ratingNumber: "Learn more",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/7020/7020082.png",
            name: "Multi-cloud",
            role: "In order to minimize the danger of vendor lock-in, optimize performance, and increase resilience and redundancy, use numerous cloud providers at the same time to disperse workloads across various platforms.",
            ratingNumber: "Learn more",
        },

    ]


    const Cloudposts = [{
        id: 1,
        title: "Telecommunications Network Enhancement ",
        description: "We used cloud engineering to improve a telecom provider's network operations. By doing this, latency was cut by 20%, network dependability increased by 30%, and customer satisfaction increased all around.",
        coverUrl: CL1,

    },
    {
        id: 2,
        title: "Media Streaming Optimization",
        description: "We implemented cloud solutions for a media streaming business, which resulted in a 50% increase in content delivery speed and a 30% decrease in infrastructure expenses. Better user experience and higher client retention were the outcomes of this.",
        coverUrl: CL2,

    },
    {
        id: 3,
        title: "E-commerce Scalability Enhancement ",
        description: "To maximize scalability during peak times, we employed cloud engineering solutions while collaborating with an e-commerce platform. Performance on the website increased by 40%, and sales income increased by 25% as a result.",
        coverUrl: CL4,

    },
    {
        id: 4,
        title: "Financial Institution Cloud Migration",
        description: "We carried out a smooth migration to cloud infrastructure in partnership with a financial institution. In addition to guaranteeing data security compliance, this action decreased infrastructure costs by 20% and increased operational efficiency by 3",
        coverUrl: CL3,

    },

    ]

    const platformprice = [
        {
            license: 'AWS Managed Services',

            icon: '/assets/icons/pricing/ic_plan_basic03.svg',

            options: [

                'Cloud-based deployment of IT infrastructure',
                'Enhancement of SaaS applications on Amazon',
                'Migration of features and databases to AWS',
                'Good practices for AWS cloud security',
            ],
        },
        {
            license: 'Azure Managed Services',

            icon: '/assets/icons/pricing/ic_plan_starter03.svg',

            options: [
                'Optimization of Azure IT infrastructure',
                'Integrating the Azure cloud with the current configuration',
                'Monitoring of Azure services',
                'Azure cloud security enhancements',
                'Data transfer to Azure',
            ],
        },
        {
            license: 'Google Cloud Managed Services',

            icon: '/assets/icons/pricing/ic_plan_premium03.svg',

            options: [
                'Google Cloud infrastructure configuration',
                'Uninterrupted deployment of Google Cloud',
                'Transferring data to Google Cloud',
                'Regular stability monitoring of GCP',
            ],
        },
    ];

    return (
        <>

            <Header />
            <CloudHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Stack sx={{ textAlign: "center", marginTop: "4rem" }} spacing={2}>
                <Typography variant="h2">
                    Our Cloud Engineering Services
                </Typography>

            </Stack><br />
            <WebServices teachers={CloudServe} />
            <Cloudsol />
            <CloudWork />
            <Container>
                <Stack spacing={2} sx={{ textAlign: "center" }}>
                    <Typography variant="h2">
                        Our Cloud Deployment Models
                    </Typography>
                    <Typography variant="body" sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                        Introducing Our Cloud Deployment Models: Personalized Approaches for Smooth Integration and Maximum Efficiency in the Changing Digital Environment
                    </Typography>
                </Stack>
            </Container><br />
            <WebServices teachers={CloudDep} />
            <br /><br />
            {/* <Price plans={_pricingMarketing2} /> */}
            <ElearningLandingCategories categories={_coursesByCategories} />
            <Cloudplatform plans={platformprice} />
            <CloudDomain />
            <Discuss /><br /><br /><br /><br />
            <MarketingFeaturedPosts posts={Cloudposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />
        </>
    )
}