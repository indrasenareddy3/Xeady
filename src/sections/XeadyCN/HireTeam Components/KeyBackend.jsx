import { Stack, Container, Typography } from "@mui/material";


export default function KeyBackend() {
    return (
        <main style={{ marginTop: "5rem", padding: "7rem" }}>
                <Container>
                    <Stack sx={{ textAlign: "center" }}>
                        <Typography variant="h2">
                            Browse Our Key Backend, Front-end and
                            Mobile App Development Stacks
                        </Typography>
                        <Typography>

                            <Stack style={{ alignItems: "center", marginTop: "3rem", marginLeft: "1rem" }}>
                                <Typography>
                                    <button className="BookButton" type="button">BOOK A CALL</button>
                                </Typography>
                                <Typography>
                                    <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
                                </Typography>
                            </Stack>
                        </Typography>
                    </Stack>
                </Container>
            </main>
    )
}