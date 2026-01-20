import { Stack, Container, Typography } from "@mui/material";

import MarketingLandingFaqs from "src/sections/_marketing/landing/marketing-landing-faqs";

export default function Sec9() {
    return (
        <main style={{ backgroundColor: "#F2F3F5", paddingTop: "3rem", paddingBottom: "10rem" }}>
                <Container>
                    <Typography variant="h2" style={{ marginLeft: '15rem', fontFamily: "sans-serif" }}>
                        Frequently Asked Questions
                    </Typography>
                    <MarketingLandingFaqs />
                    <Stack style={{ alignItems: "center", marginTop: "-2rem", marginLeft: "2rem" }}>
                        <Typography>
                            <button className="BookButton" type="button">BOOK A CALL</button>
                        </Typography>
                        <Typography>
                            <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
                        </Typography>
                    </Stack>
                </Container>

            </main>
    )
}