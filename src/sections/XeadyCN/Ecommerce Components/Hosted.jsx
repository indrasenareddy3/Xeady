import { Stack, Container, Typography } from "@mui/material";


export default function Hosted() {
    return (
        <main>
                <Container>
                    <Stack spacing={3}>
                        <Typography variant="h2">
                            Hosted eCommerce Solutions
                        </Typography>
                        <Typography variant="body" sx={{ fontSize: "18px", fontFamily: "sans-serif" }}>
                            A common option for companies wishing to create an online presence is hosted eCommerce. These solutions offer an all-inclusive platform with capabilities like shipping integration, payment processing, and product administration for your online store.
                            When selecting a hosted eCommerce solution, keep the following important factors in mind:
                        </Typography>
                    </Stack>

                </Container>
            </main>
    )
}