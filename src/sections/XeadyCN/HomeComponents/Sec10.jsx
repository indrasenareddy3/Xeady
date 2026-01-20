import { Masonry } from "@mui/lab";
import { Card, Stack, Container, Typography } from "@mui/material";

export default function Sec10() {
    return (
        <main style={{ padding: "3rem", backgroundColor: "#F2F3F5 " }}>
                <Container>
                    <Stack style={{ alignItems: 'center' }}>
                        <Typography>

                            <Stack style={{ flexDirection: "row" }} spacing={1}>
                                <Typography>
                                    <img src="src/assets/prog_imgs/star.png" alt="" />
                                </Typography>
                                <Typography>
                                    <img src="src/assets/prog_imgs/star.png" alt="" />
                                </Typography>
                                <Typography>
                                    <img src="src/assets/prog_imgs/star.png" alt="" />
                                </Typography>
                                <Typography>
                                    <img src="src/assets/prog_imgs/star.png" alt="" />
                                </Typography>
                            </Stack><br />
                        </Typography>
                        <Typography variant="h3" style={{ fontSize: "40px" }}>
                            Testimonials and Success Stories
                        </Typography>
                        <br />
                        <Typography variant="body" style={{ fontSize: "22px" }} fontFamily='sans-serif'>
                            Hear from our clients about how Capital Numbers has transformed their businesses.
                        </Typography>
                    </Stack>
                </Container><br /><br />
                <Container style={{ marginLeft: "6rem" }}>
                    <Masonry columns={3} spacing={3}>
                        <Card style={{ height: "88%", width: "29%", border: "0.1px solid grey", borderRadius: "7px" }}>
                            <Stack style={{ marginLeft: "2rem", marginTop: "3rem" }}>
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Loreum Ipsum
                                </Typography>
                                <Typography>
                                    <b>Loreum Ipsum</b>, Loreum
                                </Typography><br /><br />
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "88%", width: "29%", border: "0.1px solid grey", borderRadius: "7px" }}>
                            <Stack style={{ marginLeft: "2rem", marginTop: "3rem" }}>
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Loreum Ipsum
                                </Typography>
                                <Typography>
                                    <b>Loreum Ipsum</b>, Loreum
                                </Typography><br /><br />
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "88%", width: "29%", border: "0.1px solid grey", borderRadius: "7px" }}>
                            <Stack style={{ marginLeft: "2rem", marginTop: "3rem" }}>
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Loreum Ipsum
                                </Typography>
                                <Typography>
                                    <b>Loreum Ipsum</b>, Loreum
                                </Typography><br /><br />
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>
                    <Masonry columns={3} spacing={3}>
                        <Card style={{ height: "88%", width: "29%", border: "0.1px solid grey", borderRadius: "7px" }}>
                            <Stack style={{ marginLeft: "2rem", marginTop: "3rem" }}>
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Loreum Ipsum
                                </Typography>
                                <Typography>
                                    <b>Loreum Ipsum</b>, Loreum
                                </Typography><br /><br />
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "88%", width: "29%", border: "0.1px solid grey", borderRadius: "7px" }}>
                            <Stack style={{ marginLeft: "2rem", marginTop: "3rem" }}>
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Loreum Ipsum
                                </Typography>
                                <Typography>
                                    <b>Loreum Ipsum</b>, Loreum
                                </Typography><br /><br />
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                </Typography>
                            </Stack>
                        </Card>
                        <Card style={{ height: "88%", width: "29%", border: "0.1px solid grey", borderRadius: "7px" }}>
                            <Stack style={{ marginLeft: "2rem", marginTop: "3rem" }}>
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Loreum Ipsum
                                </Typography>
                                <Typography>
                                    <b>Loreum Ipsum</b>, Loreum
                                </Typography><br /><br />
                                <Typography style={{ fontFamily: "sans-serif", fontSize: "20px" }}>
                                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>
                </Container>
                <Container> <br />

                    <Typography variant="body" style={{ marginLeft: "30rem", fontFamily: 'sans-serif', fontSize: "20px" }}>
                        Read More Reviews
                    </Typography><br /><br /><br />
                </Container>
                <Container>
                    <Stack direction="row" style={{ alignItems: 'center', marginLeft: "16rem" }} spacing={3}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/common/award-logo-1.svg" height="65px" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/common/clutch-2023-new.svg" height="65px" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.g2.com/products/capital-numbers/widgets/stars?color=white&type=read" height="65px" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/common/award-logo-5.svg" height="65px" alt="" />
                        </Typography>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/common/award-logo-3.svg" height="65px" alt="" />
                        </Typography>
                    </Stack>

                </Container>

            </main >
    )
}