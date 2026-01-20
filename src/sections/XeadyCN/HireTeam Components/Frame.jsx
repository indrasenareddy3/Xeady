import { Masonry } from "@mui/lab";
import { Card, Stack, Container, Typography } from "@mui/material";

import Iconify from "src/components/iconify/iconify";

import './Fc.css';


export default function Frame() {
    return (
        <main style={{ padding: "3rem" }}>
                <Container>
                    <Typography sx={{ textAlign: "center" }} variant="h3">
                        Backend
                    </Typography><br />
                    <Stack sx={{ padding: "3rem" }}>
                        <Masonry columns={4} spacing={3}>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/php.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/laravel.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/codeigniter.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/symfony.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Masonry>

                        <Masonry columns={4} spacing={2}>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/python.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/django.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/nodejs.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/dotnet.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Masonry>
                    </Stack>
                    <Typography variant="h5" sx={{ textAlign: 'center' }}>
                        Other : Java, ROR, GoLang
                    </Typography><br /><br />
                    <Typography variant="h3" sx={{ textAlign: 'center' }}>
                        Frontend
                    </Typography><br />
                    <Stack sx={{ padding: "3rem" }}>
                        <Masonry columns={4} spacing={2}>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/angular.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/react.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/vuejs.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/technology/technology-35.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Masonry>

                        <Card sx={{ padding: "2rem", width: "25%", marginLeft: "24rem" }} className="fc">
                            <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                <Typography>
                                    <img alt="" className="img1" src="https://www.capitalnumbers.com/images/technology/technology-36.svg" />
                                </Typography>
                                <Typography>
                                    <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                </Typography>
                            </Stack>
                        </Card>
                    </Stack><br />
                    <Typography variant="h3" sx={{ textAlign: "center" }}>
                        Ecommerce
                    </Typography>
                    <Stack sx={{ padding: "3rem", marginLeft: "5rem" }} direction="row" spacing={3}>
                        {/* <Masonry columns={3} spacing={2} sx={{ alignContent: 'center' }}>
                            <Card sx={{ padding: "2rem", width: "20%" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/magento.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem", width: "25%" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/woocommerce.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                            <Card sx={{ padding: "2rem", width: "25%" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/shopify.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>

                        </Masonry> */}
                        <Typography>
                            <Card sx={{ padding: "2rem", width: "100%" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/magento.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Typography>
                        <Typography>
                            <Card sx={{ padding: "2rem", width: "100%" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/woocommerce.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Typography>
                        <Typography>
                            <Card sx={{ padding: "2rem", width: "120%", height: "95%" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/shopify.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Typography>
                    </Stack>
                    <Container>
                        <Typography variant="h3" sx={{ textAlign: "center" }}>
                            CMS
                        </Typography><br />
                        <Stack sx={{ padding: "3rem", marginLeft: "13rem" }} direction="row" spacing={3}>
                            {/* <Masonry columns={2} spacing={2} sx={{ alignContent: 'center' }}>
                                <Card sx={{ padding: "2rem", width: "20%" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img className="img2" src="https://www.capitalnumbers.com/images/svg_logos/technology/wordpress.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                                <Card sx={{ padding: "2rem", width: "20%" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img className="img2" src="https://www.capitalnumbers.com/images/svg_logos/technology/drupal.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>

                            </Masonry> */}
                            <Typography>
                                <Card sx={{ padding: "2rem", width: "100%" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/wordpress.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                            </Typography>
                            <Typography>
                                <Card sx={{ padding: "2rem", width: "100%" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/drupal.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                            </Typography>
                        </Stack><br />
                        <Typography variant="h3" sx={{ textAlign: 'center' }}>
                            Mobility
                        </Typography><br />
                        <Stack sx={{ padding: "3rem" }}>
                            <Masonry columns={4} spacing={2}>
                                <Card sx={{ padding: "2rem" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/ios.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                                <Card sx={{ padding: "2rem" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/android.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                                <Card sx={{ padding: "2rem" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/reactnative.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                                <Card sx={{ padding: "2rem" }} className="fc">
                                    <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                        <Typography>
                                            <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/ionic.svg" />
                                        </Typography>
                                        <Typography>
                                            <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                        </Typography>
                                    </Stack>
                                </Card>
                            </Masonry>
                        </Stack>
                        <Typography variant="h3" sx={{ textAlign: "center" }}>
                            Low Code/No Code
                        </Typography><br />
                        <Stack sx={{ padding: '3rem' }}>
                            <Card sx={{ padding: "2rem", width: "25%", marginLeft: "23rem" }} className="fc">
                                <Stack sx={{ textAlign: 'center' }} spacing={5}>
                                    <Typography>
                                        <img alt="" className="img1" src="https://www.capitalnumbers.com/images/svg_logos/technology/webflow.svg" />
                                    </Typography>
                                    <Typography>
                                        <Iconify icon="basil:arrow-right-outline" className="fc1" />
                                    </Typography>
                                </Stack>
                            </Card>
                        </Stack>
                    </Container>
                    <br />
                    <Typography variant="h5" sx={{ textAlign: "center" }}>
                        Looking for something specific? Please get in touch
                    </Typography><br /><br /><br />
                    <Stack style={{ marginTop: "-3rem", textAlign: "center" }}>
                        <Typography>
                            <button className="BookButton" type="button">BOOK A CALL</button>
                        </Typography>
                        <Typography>
                            <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
                        </Typography>
                    </Stack>
                </Container>
            </main >
    )
}