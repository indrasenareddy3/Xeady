import { Masonry } from "@mui/lab";
import { Grid, Stack, Container, Typography } from "@mui/material";

import './Call.css';

export default function Section1() {
    return (
        <>
            <main style={{ padding: "10rem", color: "white", backgroundColor: "#142629", marginTop: "5rem" }}>
                <Container>
                    <Grid>
                        <Stack style={{ alignItems: "center" }} direction="column">
                            <Typography variant="h2" style={{ marginLeft: "2rem" }}>
                                Your Technology Partner for Custom,<br />
                            </Typography>
                            <Typography variant="h2">
                                Innovative, and Quality Software Solutions
                            </Typography>
                            <br />
                            <Typography variant="h5">
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula
                            </Typography>
                        </Stack>
                        <br />
                    </Grid>
                    <Masonry columns={7}>
                        <Typography>
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Loreum Ipsum
                        </Typography>

                    </Masonry>
                    <Stack style={{ marginTop: "3rem", marginLeft: "25rem" }}>
                        <Typography>
                            <button className="BookButton" type="button">BOOK A CALL</button>
                        </Typography>
                        <Typography>
                            <a className="Secbtn" href="">Or, Use this form to tell us about your needs.</a>
                        </Typography>
                    </Stack>
                </Container>

            </main>
            <main style={{ backgroundColor: "black", padding: "2rem" }}>
                <Container >
                    <Masonry columns={4}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/new-home-banner/clutch-seeklogo.svg" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/new-home-banner/goodfirms.svg" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/new-home-banner/g-two.svg" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/new-home-banner/trustpilot.svg" alt="" />
                        </Typography>
                    </Masonry>
                </Container>

            </main>
        </>
    );
}