import { Stack, Container } from "react-bootstrap";

import { Grid, Typography } from "@mui/material";

export default function Sec7() {
    return (
        <main style={{}}>
                <Container>
                    <Grid container>

                        <Grid xs={6}>
                            <Stack style={{ backgroundColor: "#142629", padding: "1rem", color: "white" }}>
                                <Typography variant="h3">
                                    Why Choose
                                </Typography>
                                <Typography variant="h1">
                                    Loreum
                                    <br /> Ipsum ?
                                </Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={6}>
                            <Stack style={{ backgroundColor: "#ff4500", padding: "4.4rem", color: "white", fontFamily: "sans-serif", fontSize: "22px" }}>
                                <Typography variant="body" sx={{ fontFamily: "sans-serif", fontSize: "22px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                                    Aenean commodo ligula eget dolor. Aenean massa.
                                </Typography>
                            </Stack>
                        </Grid>

                    </Grid>
                </Container>
            </main>
    )
}