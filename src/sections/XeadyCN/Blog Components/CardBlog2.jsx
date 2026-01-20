import { m } from 'framer-motion';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import Box from '@mui/material/Box';
// import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import A4 from 'src/assets/data/Images2/A4.jpg';
import A5 from 'src/assets/data/Images2/A5.jpg';
import A6 from 'src/assets/data/Images2/A6.jpg';

import Image from 'src/components/image';
import { varHover, varTranHover } from 'src/components/animate';
// ----------------------------------------------------------------------

export default function CardsBlog2() {


    const offices = [
        {
            id: 1,
            country: "Ten Innovations to Watch in Software Testing in the Future",
            address: "Exciting innovations will be seen in software testing in the future. While containerization and microservices demand effective testing, AI-driven tools automate processes and increase test coverage. Early defect discovery and collaboration are encouraged by DevOps approaches and continuous testing. Software testing will change in the future as a result of these developments. ",


            photo: A4,

        },
        {
            id: 2,
            country: "A Comprehensive Guide to PHP Application Security",
            address: "It is essential to secure your PHP apps. Use secure coding techniques like input validation and error handling, and keep your PHP version up to date. Use robust authentication procedures and encryption for sensitive data. Remain alert by keeping abreast of security concerns and updating dependencies. ",


            photo: A5,

        },
        {
            id: 3,
            country: "A Comparative Study of Python Web Frameworks: Django, Flask, and FastAPI",
            address: "A comparison of Flask, Django, and FastAPI reveals that Flask is better for flexibility, Django is better for complicated apps, and FastAPI is better for high-performance APIs. It is essential to comprehend these variations in order to select the appropriate framework for your project. ",


            photo: A6,

        },

    ]

    return (
        <>
            {/* <Container
        sx={{
          pt: 5,
          pb: 10,
          textAlign: { xs: 'center', md: 'left' },
        }}
      >
        <Typography variant="h2">
          We Work <br />
          Worldwide.
        </Typography>

        <Typography sx={{ color: 'text.secondary', mt: 3 }}>
          {`We'd love to talk about how we can help you.`}
        </Typography>
      </Container> */}

            <Box
                sx={{
                    py: { xs: 10, md: 15 },

                }}
            >
                <Container>

                    <Box
                        sx={{
                            gap: 4,
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'repeat(1, 1fr)',
                                sm: 'repeat(2, 1fr)',
                                md: 'repeat(3, 1fr)',
                            },
                            marginTop: "-6rem"
                        }}
                    >


                        {offices.map((office) => (
                            <OfficeCard key={office.id} office={office} />
                        ))}
                    </Box>
                    {/* 
                    <Pagination
                        count={10}
                        color="primary"
                        sx={{
                            pb: 10,
                            [`& .${paginationClasses.ul}`]: {
                                justifyContent: 'center',
                            },
                            marginTop: "5rem"
                        }}
                    /> */}
                </Container>
            </Box>
        </>
    );
}

// ----------------------------------------------------------------------

function OfficeCard({ office }) {
    const { country, address, photo, email, phoneNumber, id } = office;

    return (
        <Paper
            component={m.div}
            whileHover="hover"
            sx={{
                borderRadius: 2,
                overflow: 'hidden',
                '&': {
                    boxShadow: (theme) => theme.customShadows.z24,
                },
            }}
        >
            <Box sx={{ overflow: 'hidden', cursor: "pointer" }}>
                <m.div variants={varHover()} transition={varTranHover()}>
                    <Image src={photo} alt={country} ratio="4/3" />
                </m.div>
            </Box>

            <Stack spacing={2} sx={{ p: 3 }} component={m.div} variants={{ hover: { opacity: 0.8 } }} >
                {/* <Link sx={{ mb: 0.5, cursor: "pointer" }} component={RouterLink} href={paths.marketing.post} color="inherit" variant="h5">
                    {country}
                </Link> */}
                <NavLink
                    style={{

                        cursor: 'pointer',
                        textDecoration: 'None',
                        transition: 'primary 0.3s',
                        color: "black",
                        fontSize: "20px",


                    }}


                    to='/marketing/post'
                    state={{ id }}

                >
                    <Typography variant='h5'>
                        {country}
                    </Typography>

                </NavLink>
                <Typography variant="body2" sx={{ mt: 0.5, fontSize: "16px" }}>
                    {address}
                </Typography>
                {/* <Typography variant="h6" sx={{ mt: 0.5, fontSize: "16px" }}>
                    <button type='button'> {email}</button>
                </Typography> */}
                <Typography>
                    <button type='button' style={{ fontSize: "16px", backgroundColor: "#fff", border: "1px solid white", color: "orangered", cursor: "pointer" }}>READ MORE</button>
                </Typography>



                {/* <Stack spacing={0.5}>
          <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle2' }}>
            <Iconify icon="carbon:location" width={24} sx={{ mr: 1 }} /> Address
            <Link sx={{ lineHeight: 0 }}>
              <Iconify icon="carbon:launch" width={18} sx={{ ml: 1 }} />
            </Link>
          </Stack>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {address}
          </Typography>
        </Stack> */}

                {/* <Stack spacing={0.5}>
          <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle2' }}>
            <Iconify icon="carbon:mobile" width={24} sx={{ mr: 1 }} /> Phone
          </Stack>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {phoneNumber}
          </Typography>
        </Stack> */}

                {/* <Stack spacing={0.5}>
          <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle2' }}>
            <Iconify icon="carbon:email" width={24} sx={{ mr: 1 }} /> Email
          </Stack>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {email}
          </Typography>
        </Stack> */}
            </Stack>

        </Paper>

    );
}

OfficeCard.propTypes = {
    // office: PropTypes.shape({
    //     address: PropTypes.string,
    //     country: PropTypes.string,
    //     email: PropTypes.string,
    //     phoneNumber: PropTypes.string,
    //     photo: PropTypes.string,
    // }),
    // id: PropTypes
    office: PropTypes.object
};
