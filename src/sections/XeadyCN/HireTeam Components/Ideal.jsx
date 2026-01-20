import { Grid, Container, Typography } from "@mui/material";

import MarketingLandingFaqs from "src/sections/_marketing/landing/marketing-landing-faqs";

export default function Ideal() {
    return (
        <main style={{ padding: "3rem", backgroundColor: "#F2F3F5" }}>

                <Container>
                    <Typography variant="h2" sx={{ textAlign: "center" }}>
                        Your ideal choice, whether you need just any one talent or a full-cycle development team
                    </Typography>
                    <Grid container>

                        <Grid xs={12}>
                            <MarketingLandingFaqs />
                        </Grid>
                    </Grid>

                </Container>
            </main>
    )
}