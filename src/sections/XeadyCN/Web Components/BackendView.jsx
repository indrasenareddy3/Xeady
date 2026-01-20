import { Stack, Container, Typography } from "@mui/material";

import { _testimonials } from "src/_mock";
import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import MarketingFeaturedPosts from "src/sections/blog/marketing/marketing-featured-posts";
import MarketingTestimonial from "src/sections/_marketing/testimonial/marketing-testimonial";
import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";
import MarketingServicesHowItWork from "src/sections/_marketing/services/marketing-services-how-it-work";

import BackHero from "./BackHero";
import FrontCards from "./FrontCards";
import WebServices from "./WebServices";
import FrontCards2 from "./FrontCards2";
import Backprocess from "./Backprocess";
import FrontService from "./FrontService";

export default function BackendView() {

    const BackServe = [

        {
            id: "1",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/6528/6528199.png",
            name: "Custom Development",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "2",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/3159/3159310.png",
            name: "Cloud Integration",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            name: "Dedicated Backend Developers",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/11987/11987373.png",
            name: "Backend for Mobile & Web Apps",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9784/9784585.png",
            name: "Re-Engineering",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "7",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/2792/2792279.png",
            name: "Backend Modernization",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "8",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/13619/13619296.png",
            name: "API Development",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "9",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/9760/9760034.png",
            name: "Support & Maintenance",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "10",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099473.png",
            name: "Custom Database Development",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
        },
        {
            id: "11",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/8099/8099237.png",
            name: "Technical Back-end Audit",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",

        }

    ]
    const BackCards = [
        {
            id: 1,
            icon: "https://t3.ftcdn.net/jpg/03/52/67/82/240_F_352678266_NFcwIwhhY76mkQItT4lCxyxcCTP3LgvY.jpg",
            name: "Node.js",

        },
        {
            id: 2,
            icon: "data:image/jpeg;base64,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",
            name: "MEAN Stack",

        },
        {
            id: 3,
            icon: "",
            name: "MERN Stack",

        }



    ]
    const BackCards2 = [
        {
            id: 1,
            icon: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAz1BMVEX///8AAAAAERv+AAD+8fAAAAv//f39m5f4+Pn+i4X/3tzMzc8oLDL/6un9fHXHyMoiJSz/TEIAEh3j5OUADBj/QjeDh4xla3D/PjEAAAYAAA28vsEyOD8jKzQABhQAABFdYmb+IQZxdnr+qaX+yMWgpKj/WlL+cmvu7u//8O/+1tT/Khz+vLna3N7+h4D+Ukn+sq7+k47+amL/Jxf+oZ3+zsuUl5uxtLf+dnH/NCb+YVr+Zl3+wL39rqkUGSFVWl9CR01ITVKpq62IjZEtND1wUUJqAAAIDElEQVR4nO2aa0PiOhCGk6aUAiLSFmi5FFq5Y1EERdQFlP3/v+lMegfZc9YrlDPPB4U2jXk7k5lJIiEIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIsot0dz0eHHoQ30k2zXR2fSMeehzfxqTEMvnhgnXvDj2Sb0Fs6+wpyz/dFFkve+jhfD3DB3Z9JRKJf85PFqPL/KFH9LWIGZ2lY5qyt+z61752Pzair4axorR95WrBJrutxDSznpMpcsCmi/QwdkFq96ZsvN1Iuumy81v28PyjQ/siRDbOMD2yWf7cWqT1zFab7COz2pI4Y1YmgWYU2YwMe5buueAAsuKYZEtxhdlzVpq5nwaZqZVOnEaRpblnXrPeHREviywDHhtXmL/Up5MwgbQf2OONtLejo8VVCEJmbAEzTb/jw48pbHdZNz5LxfZ0+pisbOIrBBfsTUc33seYQmbtRloofB5+anBfQqiQDIrnXtaPK5yWrOJlbOplJ5Y+Ov/JAX6aSGF+n0Irk4WCPCxWZyV2nu+emEIoVrusN5T4HCyy2zaRTk0hXBrMRlDYQflaeoZvp6gQwgsUqyU2cYPoaSok5HlU9JPEqSrMl8b+3ZNVqAe6UOGx8V8KJ/61SCF5PCWFbfboV92Rwvai95MD/DT/olC6u2aPvIhx73oKpWyRFYf7Ojpa/qwwP2H6TMxmGC9MJU9hdjJdzJK1tPizQlgrnnMPlXitdgc2fCDSVYk95RO2PPyDwnF7Eds4feaeWRoPF4ncTN2rsKhbpWAH1b010aeLErhr0uzH2aNQHE+t3cmWtUbWLJkHN28Uipds9LCz3TS4tBYJW/dGbCuEOXfL14AxJMgaXda9Kp2GwuyDNbraMWC2N4VrA/0UFD6k2Wi2oy+fYe7+cP4kFE4Xk53jwwFkxYlbwpyCwgHMtp0I+txl13dvKu+EESkkYmbEYpv2UvaaFa+CbyehEJYNY9YNjvKhBNVjWfFEFEJiGPm7+L90dhv32SQrnG1f+MWP8tsldru9RkquwgHr7RZo6YVudXdPmK5GyTqtiNFlpd2j3bbe28mK4mTEbn5sSF9N+ylMCT7bJ6Sg79fUGids3btFcDAasqPw6pH12iTZ5MdMj4XULYWDnsVO4Z/BoqN8sqWQb9ZMkrju3UVyj/Kf7giJnXJLRLzRvc2a0yA/Y6OxzD8FNhw+sVL7FAwYIo4XjG9VeAqHvf3//pVshufs+sZVmE+PrHRSMsQ9oP5lW/Fmwc6fixO+3f3+rW2V/6l3P/VpZEqpVvvr5hLU3FNr+79o/pbCEv7WB577JDJVlIvCOx7IZqzS5YcyYO5M0VIfefBzyFQQ3qWQSMMPTsDDKXyfDT9OYmz4YdCG38T/QuFbL5Ud5z9SpOo48t/0Hu/oeGxYsFf1+toukL5t2+U+IZ2K7VPxWnYq63p9tVHJvGJX5iTHb4WP98vQztXllFfr+rrFu+Aci0K1RWlTEDSDvjgmpQ0Ya4saPrQDLQqUGpogNCmt3VODlom6hl+5oIMCfKnDUzLvSNO0KjU67o0j8VL1BUoAAUYlKLTSEDQ+1kpKUDyMV0LmiqkopkGbinbxoimpMiFlqoBQn0pVSUFx1m9RRaBN0zAEgd4fVuGWDdd8XLRyX25SgZvSU6gIBnXpEGdpKhptlO9X8BZMQTBAmkMV88X3RQL2PcsRudIUUuZcVZ1yVRPo/GgUbkCgVnaDSGcpRAqN8muH4xDFFMwzPmDSr0BjhSsk66bSnHs9dKhiVKCghxe08oKRA6762zkSL1XXpkJtP0rWaKSQBk3mFJzTr9TlVcq1oQRXhZT/WKuqULhf9VS5vFIl1TkSG9ZgDlJfoASWiRQGyw9uzzBuOornpUQFeytu/Mw1FK3K306sWX9lNlv941B4T5VqJbwHltlVqK41JQqbst30vFQupwS64Zc2nrQNjz25mkdhZQpL9Si8FAaq0E54z0ntUyjQfthiY3gKufG1Jfzu1zWhmnOjKwTkAAhIF4dUGNlQtrcUqtobhU5d02hUzXCLuQr7L6bA5yrMXXMFb8AGhWYqwmg6x6EwtIlL7a2X9rmXOuHD5VTQHvybgneumkoVciaXbq4rrYjKIedhLJa+pjxn87DfeqkMEiIrg08GCvvwNtYq/1nnLwByBt3dkzkGG0IkhFJmHt16G0vL3DhBNX1vCKHNV1WlWusEIRRqgCAdQlB23Jl7QIVntb6HzOePdlZzh+asq8pbhWAlgbZciTLEWj9bENelm6u6GWTOOqTFsi+xsKR8JXJALxVeWivOusaDi2Auy7VCbfO7KuyxIZ9wAl13aoVXuwmNQxuqvzXBhNCk+KogVVI71ydybmNAdJofVqFmcjQ+weYUhp3SLhSqmanlHoWyzZ2XLi+qUGGbkULwX+gpqsDhTSi0Ae/uDAofWjmkDbUAL4TU6qARlhGacVZrmOZvrpDGFEIAbYJ1ofgxqb0xhFBSYQl9mFq44n29gBrcrJqKkFq6bXJnmnmI/dJmI6TJ4zxRyw2epS/KjgrXeFSxl41mfNN4XlF4i3UHqvOGsgl6qlw0Ghd2lCxz92s332u2NzVz9UZjSX4eNYY3OlnNdTpz+CLxaxJEl/CWT1+ddzowx9w7/ehq/JvbtwMrknmw3yHz+9+uB0EQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEEQBEH+T/wDEtjOXxOBLt0AAAAASUVORK5CYII=",
            name: "Laravel",

        },
        {
            id: 2,
            icon: "https://cdn-icons-png.flaticon.com/128/9307/9307630.png",
            name: "Django",

        },
        {
            id: 3,
            icon: "https://cdn-icons-png.flaticon.com/128/2748/2748383.png",
            name: ".NET",

        }



    ]
    const Backposts = [{
        id: 1,
        title: "ChatBot Development for HealthCare Industry",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 2,
        title: "Integrating the Bella Chatbot with Amazon's Virtual Assistant, Alexa",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 3,
        title: "UI/UX Development for Energy Management Software",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },
    {
        id: 4,
        title: "How We Helped PRS Courier Services Digitize their Business",
        description: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        coverUrl: "https://unsplash.com/photos/person-holding-white-and-blue-click-pen-fSWQPBxqClg",

    },


    ]

    const BackServe3 = [

        {
            id: "1",

            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber1: "Learn more",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/1126/1126012.png"
        },
        {
            id: "2",

            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber2: "Learn more",
            avatarUrl: "https://image.shutterstock.com/image-vector/angular-emblem-white-letter-on-260nw-1527054845.jpg"
        },
        {
            id: "3",

            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber3: "Learn more",
            avatarUrl: "https://t3.ftcdn.net/jpg/05/83/61/64/240_F_583616418_CYdixHVmW7xmITKTpwtpZxOtexp2MoQ8.jpg"
        },
        {
            id: "4",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber4: "Learn more",

        },
        {
            id: "5",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber5: "Learn more"
        },

        {
            id: "6",
            avatarUrl: "https://cdn-icons-png.flaticon.com/128/977/977597.png",
            role: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,",
            ratingNumber6: "Learn more"
        },


    ]


    return (

        <>
            <Header />
            <BackHero />
            {/* <CareerOurClients brands={_brandsColor} /> */}
            <Container>
                <Stack sx={{ textAlign: "center" }} spacing={3}>

                    <Typography variant="h2">
                        Backend Development Services
                    </Typography>
                    <Typography variant="body" sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                        Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                    </Typography>
                </Stack>
            </Container>
            <WebServices teachers={BackServe} />
            <Typography variant="h2" sx={{ textAlign: 'center', marginTop: "-3rem" }}>
                Our Backend FrameWork Expertise
            </Typography><br />
            <FrontService teachers={BackServe3} />
            <Typography variant="h2" sx={{ textAlign: "center", marginTop: "-3rem" }}>
                Related Backend Technologies
            </Typography><br />
            <FrontCards categories={BackCards} />
            <FrontCards2 categories={BackCards2} />
            <Typography variant="h2" sx={{ textAlign: "center" }}>
                We Offer Full Cycle Development Teams
            </Typography>
            <MarketingServicesHowItWork />
            {/* <Price plans={_pricingMarketing2} /> */}
            <Backprocess />
            <MarketingFeaturedPosts posts={Backposts} />
            <MarketingTestimonial testimonials={_testimonials} />
            <MarketingLandingFreeSEO />

            <Footer />


        </>
    )
}