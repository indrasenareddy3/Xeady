import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';



// ----------------------------------------------------------------------

export default function MernStack() {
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
                    What is MERN Stack?
                </Typography>
                <Typography variant='body' sx={{ fontFamily: "sans-serif", fontSize: "19px", color: "text.secondary" }}>
                    The popular online development framework known as the MERN stack is composed of four main components: Express.js, React, Node.js, and MongoDB. It enables programmers to utilize JavaScript across the whole stack of a web application,
                    from the front end to the back end.
                </Typography>
            </Stack><br /><br />
            <Stack spacing={3}>
                <Grid container spacing={3}>
                    <Grid xs={12} md={6}>

                        <BrandInfo

                            logo="https://cdn-icons-png.flaticon.com/128/1449/1449158.png"
                            name="Mongo DB"
                            description="The MERN stack uses the flexible and scalable NoSQL database MongoDB. For managing massive amounts of unstructured data, it is perfect because it saves data in documents that resemble JSON. "
                            path="#"
                            sx={{ height: 1 }}
                        />
                    </Grid>
                    <Grid xs={12} md={6}>
                        <BrandInfo
                            logo="https://img.icons8.com/?size=80&id=N3G7bBnphi53&format=png"
                            name="React"
                            description="A JavaScript package called React is used to create MERN stack user interfaces. It makes it easier for developers to design dynamic and interactive user interface components, which helps them construct single-page applications that offer a seamless user experience. "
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
                            description="An efficient and scalable backend application creation process in the MERN stack is made easier using Express.js, a web application framework for Node.js. Regarding HTTP requests and routing, it offers a straightforward and adaptable method. "
                            path="#"
                            sx={{ height: 1 }}
                        />

                    </Grid>
                    <Grid xs={12} md={6}>
                        <BrandInfo
                            logo="https://img.icons8.com/?size=32&id=FQlr_bFSqEdG&format=png"
                            name="Node JS"
                            description="JavaScript code can be run outside of a web browser using the Node.js runtime environment. JavaScript developers can use Node.js, the backend runtime in the MERN stack, to create server-side applications. It is effective at managing multiple requests at once because of its event-driven architecture and non-blocking I/O. "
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
            <SvgColor src={logo} sx={{ width: 48, height: 48,bgcolor:"primary.main" }} />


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
