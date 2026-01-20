import { Grid, Stack, Container, Typography } from "@mui/material";

import BB from "./BB";

export default function Flex() {
    return (
        <main style={{ marginTop: "5rem", padding: "3rem", backgroundColor: "black" }}>
                <Container>
                    <Grid container sx={{ padding: "3rem" }} >
                        <Grid xs={7}>
                            <Stack sx={{ color: "white" }} spacing={3}>
                                <Typography variant="h2">
                                    Our Flexible
                                    Engagement Models
                                </Typography>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/engagement-model/banner-graphic.png" alt="" />
                                </Typography>
                            </Stack>
                        </Grid>
                        <Grid xs={4} >
                            <Stack style={{ color: "white" }}>
                                <Typography sx={{ fontSize: "20px", marginLeft: "2rem" }}>
                                    Lorem ipsum dolor sit amet,
                                    consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                                    Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                                </Typography>
                                <Typography>
                                    <BB />
                                </Typography>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </main>
    )
}