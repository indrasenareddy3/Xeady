import { m } from 'framer-motion';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
// import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Image from 'src/components/image';
// import Iconify from 'src/components/iconify';
import { varHover, varTranHover } from 'src/components/animate';
// import { RouterLink } from 'src/routes/components';
// import { paths } from 'src/routes/paths';
// import { Link } from '@mui/material';
import { NavLink } from 'react-router-dom';

// import { Pagination, paginationClasses } from '@mui/material';
import A1 from 'src/assets/data/Images2/A1.jpg';
import A2 from 'src/assets/data/Images2/A2.jpg';
import A3 from 'src/assets/data/Images2/A3.jpg';
// ----------------------------------------------------------------------

export default function CardsBlog() {


    const offices = [
        {
            id: 4,
            country: "How to Select the Appropriate API Development Firm",
            address: "The success of your project depends on selecting the best API development firm. Look for evaluations that are positive, experience, and clear communication. Make sure they comprehend your requirements and provide honest pricing and assistance. You can identify the ideal partner for your project by doing extensive investigation. ",


            photo:  A1,

        },
        {
            id: 5,
            country: "AI in E-Commerce: Creating a Future for Customer Interaction",
            address: "AI transforms e-commerce by increasing client interaction via personalized recommendations, in-the-moment chatbots, and predictive inventory analytics. AI improves customer pleasure and loyalty by helping firms forecast demand and personalize promotions through the analysis of client data. It's going to change the way that customers interact with eCommerce and help to shape its future. ",


            photo: A2,

        },
        {
            id: 6,
            country: "Next Generation of API Development: Transitioning from REST to GraphQL and gRPC",
            address: "GraphQL and gRPC are replacing REST in API development in order to improve performance and scalability. Clients can request particular data via GraphQL, while services can transmit data quickly thanks to gRPC. With this transformation, API development enters a new era that promises quicker and more customized data exchanges in contemporary apps.",


            photo: A3,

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
                {/* <Typography variant="h5" sx={{ mb: 0.5, cursor: "pointer" }}>

                </Typography> */}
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
                    variant='h2'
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
    //     id: PropTypes.number.isRequired
    // }).isRequired,
    office: PropTypes.object
};
