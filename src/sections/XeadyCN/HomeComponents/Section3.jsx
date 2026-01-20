import { Masonry } from "@mui/lab";
import { Stack, Container, Typography } from "@mui/material";

import Iconify from "src/components/iconify";

import './More.css';

export default function Section3() {
    return (
        <main style={{ padding: "9rem" }}>
                <Container>
                    <Stack sx={{ textAlign: "center", marginTop: "-4rem" }}>
                        <Typography variant="h2" >
                            “On-Demand” Software Development<br />
                            Services That Help You Grow Faster,Reduce<br />
                            Costs, and Deliver High-Quality Results
                        </Typography>
                    </Stack>
                    <br /><br />
                    <Masonry columns={2} spacing={5} sx={{ marginLeft: "1rem" }}>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Web Development
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify className="icon1" icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Software Development
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify className="icon1" icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                    </Masonry>
                    <Masonry columns={2} spacing={5} sx={{ marginLeft: "1rem" }}>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                DevOps & Cloud
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify className="icon1" icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Mobile App Development
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify className="icon1" icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                    </Masonry>
                    <Masonry columns={2} spacing={5} sx={{ marginLeft: "1rem" }}>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Digital Transformation
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify className="icon1" icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Blockchain Development
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                    </Masonry>
                    <Masonry columns={2} spacing={5} sx={{ marginLeft: "1rem" }}>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Product Engineering
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                UI & UX Design
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                    </Masonry>
                    <Masonry columns={2} spacing={5} sx={{ marginLeft: "1rem" }}>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Full Stack Development
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                        <Stack direction="column">
                            <Typography variant="body" style={{ fontFamily: "sans-serif", fontSize: "2rem" }}>
                                Quality Assurance and Testing
                            </Typography>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                                Aenean massa. Cum sociis natoque penatibus
                                et magnis dis parturient montes, nascetur ridiculus mus.
                            </Typography>
                            <Typography>
                                <a className="lm" href="">Learn More <Iconify className="icon1" icon="flowbite:arrow-right-solid" /></a>
                            </Typography>
                        </Stack>
                    </Masonry>
                    <Stack style={{ alignItems: "center", marginTop: "3rem", marginLeft: "-2rem" }}>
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