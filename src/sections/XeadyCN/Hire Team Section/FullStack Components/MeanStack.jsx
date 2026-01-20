import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';



// ----------------------------------------------------------------------

export default function MeanStack() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },
                marginBottom: "4rem"

            }}
        >
            <Stack sx={{ textAlign: "center" }} spacing={2}>
                <Typography
                    variant="h2"

                >
                    What is MEAN Stack?
                </Typography>
                <Typography variant='body' sx={{ fontFamily: "sans-serif", fontSize: "19px", color: "text.secondary" }}>
                    A complete web development framework for JavaScript is called MEAN Stack. Express.js, Angular (formerly AngularJS), Node.js, and MongoDB are its four main technological components. With these tools, developers can use JavaScript
                    on the client and server sides to create dynamic, scalable online applications.
                </Typography>
            </Stack><br /><br />
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={6}>

                        <BrandInfo

                            logo="https://cdn-icons-png.flaticon.com/128/1449/1449158.png"
                            name="Mongo DB"
                            description="A NoSQL database that uses an adaptable JSON-like structure to store data. It makes it simple to scale and adjust to evolving data structures."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={6}>
                        <BrandInfo
                            logo="https://cdn.iconscout.com/icon/premium/png-512-thumb/angular-8943975-7282772.png?f=webp&w=256"
                            name="Angular"
                            description="An interactive and dynamic front-end JavaScript framework created by Google for single-page applications (SPAs). The features it provides include templating capabilities, dependency injection, and data binding. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>


                </Grid>


            </Stack>

            <Stack spacing={3} sx={{ marginTop: "2rem" }}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={6}>
                        <BrandInfo
                            logo="https://img.icons8.com/?size=50&id=kg46nzoJrmTR&format=png"
                            name="Express JS"
                            description="A simple Node.js web application framework that makes it easier to create server-side apps by offering powerful functionality and middleware for managing HTTP requests and routing. "
                            path="#"
                            sx={{ height: 1 }}
                        />

                    </Grid>
                    <Grid xs={12} md={6}>
                        <BrandInfo
                            logo="https://cdn-icons-png.flaticon.com/128/1349/1349937.png"
                            name="Node JS"
                            description="A JavaScript runtime environment installed on the server that permits the execution of JavaScript scripts. It is based on the V8 JavaScript engine in Chrome and offers an event-driven, non-blocking architecture for creating high-performance network applications."
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>




                </Grid>


            </Stack>
        </Container>
    );
}

// ----------------------------------------------------------------------

function BrandInfo({ logo, name, description, path, sx, ...other }) {
    return (
        <Stack
            alignItems="center"
            justifyContent="center"
            sx={{
                p: 5,
                borderRadius: 2,
                textAlign: 'center',
                border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
                ...sx,
            }}
            {...other}
        >
            <SvgColor src={logo} sx={{ width: 48, height: 48 , bgcolor:"primary.main"}} />


            <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
                {name}
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary', fontFamily: "sans-serif", fontSize: "19px" }}>
                {description}
            </Typography>


        </Stack>
    );
}

BrandInfo.propTypes = {
    logo: PropTypes.node,
    sx: PropTypes.object,
    name: PropTypes.string,
    path: PropTypes.string,
    description: PropTypes.string,
};
