import { Masonry } from "@mui/lab";
import { Stack, Container, Typography } from "@mui/material";

export default function Section9() {
    return (
        <main style={{ padding: "3rem", backgroundColor: "" }}>
                <Container>
                    <Typography variant="h2" sx={{ textAlign: "center" }}>
                        Our Engagement Models
                    </Typography><br />
                    <Masonry columns={2} sx={{ padding: "4rem" }}>
                        <Stack direction="row" spacing={2}>
                            <Typography>
                                <img src="https://www.capitalnumbers.com/images/company-profile/time-materials.svg" height="50px" width="150px" alt="" />
                            </Typography>
                            <Typography>
                                <Stack fontFamily="sans-serif" direction="column" spacing={3}>
                                    <Typography variant="h4">
                                        T&M (Time and Materials)
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                                        Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
                                        nascetur ridiculus mus.
                                    </Typography>
                                </Stack>
                            </Typography>
                        </Stack>

                        <Stack direction="row" spacing={2}>
                            <Typography>
                                <img src="https://www.capitalnumbers.com/images/company-profile/stuff-augment.svg" height="50px" width="150px" alt="" />
                            </Typography>
                            <Typography>
                                <Stack fontFamily="sans-serif" direction="column" spacing={3}>
                                    <Typography variant="h4">
                                        Staff Augmentation
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                                        Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
                                        nascetur ridiculus mus.
                                    </Typography>
                                </Stack>
                            </Typography>
                        </Stack>
                    </Masonry><br />
                    <Masonry columns={2} sx={{ padding: "4rem" }}>
                        <Stack direction="row" spacing={2}>
                            <Typography>
                                <img src="https://www.capitalnumbers.com/images/company-profile/time-materials.svg" height="50px" width="150px" alt="" />
                            </Typography>
                            <Typography>
                                <Stack fontFamily="sans-serif" direction="column" spacing={3}>
                                    <Typography variant="h4">
                                        T&M (Time and Materials)
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                                        Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
                                        nascetur ridiculus mus.
                                    </Typography>
                                </Stack>
                            </Typography>
                        </Stack>

                        <Stack direction="row" spacing={2}>
                            <Typography>
                                <img src="https://www.capitalnumbers.com/images/company-profile/stuff-augment.svg" height="50px" width="150px" alt="" />
                            </Typography>
                            <Typography>
                                <Stack fontFamily="sans-serif" direction="column" spacing={3}>
                                    <Typography variant="h4">
                                        Staff Augmentation
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
                                        Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
                                        nascetur ridiculus mus.
                                    </Typography>
                                </Stack>
                            </Typography>
                        </Stack>
                    </Masonry>
                </Container>

            </main>
    )
}