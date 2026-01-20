import { Grid, Container, Typography } from "@mui/material";

export default function Cover() {
    return (
        <main style={{ padding: "4rem", backgroundColor: "#142629", marginTop: "5rem", color: "white" }}>
                <Container>
                    <Grid container>
                        <Grid xs={5}>
                            <img alt="" />
                        </Grid>
                        <Grid xs={7}>
                            <Typography variant="h1">
                                CASE STUDIES
                            </Typography>
                        </Grid>
                    </Grid>
                </Container>
            </main>
    )
}