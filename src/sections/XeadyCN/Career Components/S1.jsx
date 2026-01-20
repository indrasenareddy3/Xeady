import { Stack, Container, Typography } from "@mui/material";

import Open from "./Open";

export default function S1() {
    return (
        <main style={{ marginTop: "5rem", padding: "10rem", backgroundColor: "#142629", color: "white" }}>
                <Container>
                    <Stack sx={{ textAlign: "center" }} spacing={3}>
                        <Typography variant="h2 "  >
                            Careers
                        </Typography>
                        <Typography>
                            <a style={{ color: "white" }} href="">Beware of Fake Job or Freelancing Offers</a>
                        </Typography>
                        <Typography variant="h2">
                            Stable, Rewarding Remote Work Opportunities from Capital Numbers
                        </Typography>

                        <Typography>
                            <Open />
                        </Typography>
                        <Typography variant="h5">
                            Loreum Ipsum Loreum
                        </Typography>
                    </Stack>
                </Container>
            </main>
    )
}