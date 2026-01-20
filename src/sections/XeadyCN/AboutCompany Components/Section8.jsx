import { Stack, Container, Typography } from "@mui/material";

import BookB from "./BookB";

export default function Section8() {
    return (
        <main style={{ padding: "4rem", backgroundColor: "#F2F3F5", fontFamily: "sans-serif" }}>
                <Container>
                    <Typography variant="h2" sx={{ marginLeft: "30rem" }}>
                        Values
                    </Typography><br />
                </Container>
                <Container style={{ padding: "7rem", marginTop: "-5rem" }}>
                    <Stack direction="row" spacing={5} sx={{ padding: "3rem", fontFamily: "sans-serif" }}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/company-profile/communicate.svg" height="55px" width="100px" alt="" />
                        </Typography>
                        <Typography variant="h6">
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                    <Stack direction="row" spacing={5} sx={{ padding: "3rem" }}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/company-profile/reinforce-trust.svg" height="55px" width="100px" alt="" />
                        </Typography>
                        <Typography variant="h6">
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                    <Stack direction="row" spacing={5} sx={{ padding: "3rem" }}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/company-profile/humble.svg" height="55px" width="100px" alt="" />
                        </Typography>
                        <Typography variant="h6">
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                    <Stack direction="row" spacing={5} sx={{ padding: "3rem" }}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/company-profile/health-care.svg" height="55px" width="100px" alt="" />
                        </Typography>
                        <Typography variant="h6">
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                    <Stack direction="row" spacing={5} sx={{ padding: "3rem" }}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/company-profile/consultation.svg" height="55px" width="100px" alt="" />
                        </Typography>
                        <Typography variant="h6">
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                    <Stack direction="row" spacing={5} sx={{ padding: "3rem" }}>
                        <Typography>
                            <img src="https://www.capitalnumbers.com/images/company-profile/top-three.svg" height="55px" width="100px" alt="" />
                        </Typography>
                        <Typography variant="h6">
                            Loreum Ipsum
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                    </Stack>
                    <BookB />
                </Container>
            </main >
    )
}