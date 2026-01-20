import { Grid, Stack, Container, Typography } from "@mui/material";

import Button from "./Button";


export default function Sec7() {
    return (
        <main style={{ backgroundColor: "#002366", color: "white", padding: "4rem" }}>
                <Container>
                    <Grid container>
                        <Grid xs={7}>
                            To be Added
                        </Grid>
                        <Grid xs={5}>
                            <Stack fontFamily="sans-serif">
                                <Typography variant="h2" sx={{ fontSize: "18px" }}>
                                    Security Matters to Us
                                </Typography>
                                <Typography sx={{ fontSize: "16px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                    Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis,
                                    ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget,
                                    arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.
                                </Typography>
                                <Typography>
                                    <Button />
                                </Typography>
                            </Stack>

                        </Grid>
                    </Grid>
                </Container>
            </main >
    )
}