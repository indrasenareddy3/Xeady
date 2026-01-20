import { Grid, Stack, Container, Typography } from "@mui/material";

export default function Sec4() {
    return (
        <main style={{ padding: "4rem" }}>
                <Container>
                    <Grid container>
                        <Grid xs={6}>
                            To be Added
                        </Grid>
                        <Grid xs={6}>
                            <Stack sx={{ fontFamily: "sans-serif" }}>
                                <Typography variant="h2">
                                    Our Story
                                </Typography><br />
                                <Typography style={{ fontSize: "17px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                    Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                                </Typography> <br />
                                <Typography style={{ fontSize: "17px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                    Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                                </Typography><br />
                                <Typography style={{ fontSize: "17px" }}>
                                    Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim.
                                    Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a,
                                    venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt.
                                    Cras dapibus. Vivamus elementum semper nisi.
                                </Typography>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </main>
    )
}