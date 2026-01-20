import { Grid, Stack, Container, Typography } from "@mui/material";

export default function TrailWorks() {
    return (
        <main style={{ padding: "7rem" }}>
                <Container>
                    <Grid xs={12} md={6} lg={6}>
                        <Stack sx={{ textAlign: "center" }} spacing={3}>
                            <Typography variant="h2">
                                How Free Trial Works?
                            </Typography>
                            <Typography variant="body" sx={{ fontSize: "19px", color: "text.secondary", fontFamily: "sans-serif" }}>
                           Easily locate the ideal developer with us. Take part in the projects, find experts with extraordinary potential, assess their work, and register. 
                            Get the best solution for your needs with budgetary restraint and transparent pricing.
                            </Typography>
                            <Typography variant="body" sx={{ fontSize: "19px", fontFamily: 'sans-serif' }}>
                                <b> During the trial period, you can </b>
                            </Typography>

                        </Stack>
                    </Grid>

                </Container>
            </main>
    )
}