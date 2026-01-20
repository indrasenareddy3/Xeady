import { Masonry } from "@mui/lab";
import { Card, Stack, Container, Typography } from "@mui/material";

import './Card.css';

export default function Sec8() {
    return (
        <main style={{ marginTop: "-2rem", padding: "8rem" }}>
                <Container>
                    <Masonry columns={5}>
                        <Card style={{ height: "93%", borderRadius: "2px", borderColor: "green" }}>
                            <Stack style={{ marginLeft: "30px", marginTop: "19px" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-1.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    2012
                                </Typography>
                                <Typography variant="h4">
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "93%", backgroundColor: "#008DC4", borderRadius: "2px" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px", color: "white" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-2.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    750
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "93%", backgroundColor: "#5bb450", borderRadius: "2px" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px", color: "white" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-3.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    25,000
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "93%" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px", borderRadius: "2px", color: "black" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-4.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    237+
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "93%", backgroundColor: "#008DC4", borderRadius: "2px" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px", color: "white" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-5.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    Top 1%
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>
                    <Masonry columns={5}>
                        <Card style={{ height: "93%", borderRadius: "2px", backgroundColor: "#5bb450" }}>
                            <Stack style={{ marginLeft: "30px", marginTop: "19px", color: "white" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-9.svg" alt="" />
                                </Typography>
                                <Typography variant="h4">
                                    Certifications
                                </Typography>
                                <Typography variant="h6">
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "93%", width: "40%", borderRadius: "2px", borderColor: "green" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-2.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    750
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>

                        <Card style={{ height: "93%", backgroundColor: "#142629", color: "white" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px", borderRadius: "4px" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-8.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    237+
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "93%", borderRadius: "2px", borderColor: "green" }}>
                            <Stack style={{ marginTop: "20px", marginLeft: "30px" }}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/common/color-box-icon-7.svg" alt="" />
                                </Typography>
                                <Typography variant="h3">
                                    Top 1%
                                </Typography>
                                <Typography variant="h4">
                                    Loreum Epsum<br />
                                    Loreum
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>
                    <Stack style={{ alignItems: "center", marginTop: "3rem", marginLeft: "2rem" }}>
                        <Typography>
                            <button className="BookButton" type="button">BOOK A CALL</button>
                        </Typography>
                        <Typography>
                            <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
                        </Typography>
                    </Stack>
                </Container>

            </main>
    )
}