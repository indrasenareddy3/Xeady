import { Masonry } from "@mui/lab";
import { Card, Stack, Container, Typography } from "@mui/material";

// import BookCallButton from "../HomeComponents/BookCallButton";
import BookB from "./BookB";

export default function Sec5() {
    return (
        <main style={{ padding: "8rem", backgroundColor: "#F2F3F5" }}>
                <Container>
                    <Stack sx={{ alignItems: "center" }}>
                        <Typography variant="h2">
                            What we offer
                        </Typography><br />
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                            Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis,
                            ultricies nec.
                        </Typography>
                    </Stack><br /><br />
                    <Container style={{ padding: "5rem" }}>
                        <Masonry columns={3} spacing={3}>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/web-application.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/custom-software.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/mobillity-solutions.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                        </Masonry>
                        <Masonry columns={3} spacing={3}>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/devops.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/devops.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/ux-design.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                        </Masonry>

                        <Masonry columns={3} spacing={3}>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/testing.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/product-engineering.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "1rem", height: "80%", width: "25%" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "2.5rem" }}>
                                    <Typography>
                                        <img alt="" src="https://www.capitalnumbers.com/images/company-profile/services/product-engineering.svg" />
                                    </Typography><br />
                                    <Typography>
                                        Loreum Ispum
                                    </Typography>
                                </Stack>
                            </Card>
                        </Masonry>
                    </Container>
                    <BookB />
                </Container>
            </main>
    )
}