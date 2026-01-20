import { Stack, Container, Typography } from "@mui/material";

export default function Sec1() {
    return (
        <main style={{ padding: "6rem", marginTop: "6rem", backgroundColor: "#142629", color: "white" }}>
                <Container>
                    To be Added
                </Container>
                <Container>
                    <Stack sx={{ alignItems: "center" }}>
                        <Typography variant="h3" sx={{ border: "1px solid orange", padding: "0.4rem" }}>
                            About Us
                        </Typography>
                        <Typography variant="h1" sx={{ marginLeft: "5rem" }}>
                            Software Development Partner for Global Enterprises, Small Businesses and Award Winning Startups
                        </Typography>
                        <Typography>
                            <Stack style={{ marginTop: "7rem" }}>
                                <Typography>
                                    To be Added
                                </Typography>
                                <Typography>
                                    Click to Watch the Video
                                </Typography>
                            </Stack>
                        </Typography>
                    </Stack>
                </Container>
            </main>
    )
}