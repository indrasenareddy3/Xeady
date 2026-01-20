import { Masonry } from "@mui/lab";
import { Card, Stack, Container, Typography } from "@mui/material";

import BookCallButton from "../HomeComponents/BookCallButton";

export default function LeadTeam() {
    return (
        <main style={{ padding: "8rem", marginTop: "3rem" }}>
                <Container>
                    <Stack sx={{ alignItems: "center" }}>
                        <Typography variant="h2">
                            Leadership Team
                        </Typography><br />
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
                            et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.

                        </Typography>
                    </Stack>
                    <Container style={{ marginTop: "3rem" }}>
                        <Masonry columns={4} spacing={3}>
                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>

                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>

                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>

                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>

                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                        </Masonry>

                        <Masonry columns={4} spacing={3}>
                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>
                                    <Typography>
                                        img to be added
                                    </Typography>
                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>
                                    <Typography>
                                        img to be added
                                    </Typography>
                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>
                                    <Typography>
                                        img to be added
                                    </Typography>
                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                            <Card sx={{ height: "86%", borderRadius: "1px" }}>
                                <Stack sx={{ alignItems: "center", marginTop: "10rem" }}>
                                    <Typography>
                                        img to be added
                                    </Typography>
                                    <Typography>
                                        <b> Loreum Ipsum</b>
                                    </Typography>
                                    <Typography>
                                        Loreum
                                    </Typography>
                                </Stack>
                            </Card>

                        </Masonry>
                    </Container>
                    <BookCallButton />
                </Container>
            </main>
    )
}