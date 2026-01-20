import { Stack, Container, Typography } from "@mui/material";


export default function Experience() {
    const CardData = [

        {
            id: "1",
            icon: "https://www.capitalnumbers.com/images/common/color-box-icon-1.svg",
            name: "2012",
            totalJobs: "Established",

        },
        {
            id: "2",
            icon: "https://cdn-icons-png.flaticon.com/128/2476/2476725.png",
            name: "750+",
            totalJobs: "Number of Employees",

        },
        {
            id: "3",
            icon: "https://cdn-icons-png.flaticon.com/128/4011/4011213.png",
            name: "25,000",
            totalJobs: "Sq.ft. Global Delivery Centre",

        },
        {
            id: "4",
            icon: "https://cdn-icons-png.flaticon.com/128/5153/5153720.png",
            name: "237+",
            totalJobs: "Clients Worldwide",

        },
        {
            id: "5",
            icon: "https://cdn-icons-png.flaticon.com/128/10150/10150345.png",
            name: "TOP 1%",
            totalJobs: "Developers in India",

        },

    ]


    return (
        <main>
                <Container>
                    <Stack spacing={2} sx={{ textAlign: 'center' }}>
                        <Typography variant="h2">
                            We Invite You to Experience Our Service
                        </Typography>
                        <Typography variant="body" sx={{ color: "text.secondary", fontFamily: "sans-serif", fontSize: "19px" }}>
                        Discover Our Excellence! Visit Us to Receive Unmatched Care Tailored to Your Needs. Let&apos;s improve your experience together.                        </Typography>

                    </Stack>
                </Container>
            </main >
    )
}