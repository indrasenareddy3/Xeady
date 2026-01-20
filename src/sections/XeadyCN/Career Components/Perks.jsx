import { Masonry } from "@mui/lab";
import { Card, Stack, Container, Typography } from "@mui/material";

export default function Perks() {
    return (
        <main style={{ padding: "4rem", backgroundColor: "#F2F3F5" }}>
                <Container>
                    <Stack sx={{ textAlign: "center" }} spacing={3}>
                        <Typography variant="h2">
                            Perks & Benefits
                        </Typography>
                        <Typography variant="body" sx={{ fontSize: "18px" }}>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                </Container>
                <Container style={{ marginTop: "4rem", padding: "3rem" }}>
                    <Masonry columns={4} spacing={2}>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon1.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon2.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon3.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon4.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>

                    <Masonry columns={4} spacing={2}>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon5.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon6.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon7.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon8.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>

                    <Masonry columns={4} spacing={2}>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon9.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon10.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon10.png  " alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                        <Card sx={{ padding: "2rem" }}>
                            <Stack direction="row" spacing={2}>
                                <Typography>
                                    <img src="https://www.capitalnumbers.com/images/career/perk-icon12.png" alt="" />
                                </Typography>
                                <Typography>
                                    Loreum Ipsum Loreum
                                </Typography>
                            </Stack>
                        </Card>
                    </Masonry>
                    <Typography>
                        <Stack style={{ textAlign: "center" }}>
                            <Typography>
                                <button className="Apply" type="button">APPLY NOW</button>
                            </Typography>

                        </Stack>
                    </Typography>
                </Container>
            </main>
    )
}