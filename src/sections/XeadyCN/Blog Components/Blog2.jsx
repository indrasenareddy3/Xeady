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
// import { Pagination, paginationClasses } from '@mui/material';

// ----------------------------------------------------------------------

export default function Blog2() {


    const offices = [
        {
            id: 1,
            country: "AI in eCommerce: Shaping the Future of Customer Engagement",
            address: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. ",


            photo: "https://www.capitalnumbers.com/images/case-study-home/new-thumb-150.jpg",
            email: "READ MORE"
        },
        {
            id: 2,
            country: "Next Generation of API Development: Transitioning from REST to GraphQL and gRPC",
            address: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. ",


            photo: "data:image/jpeg;base64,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",
            email: "READ MORE"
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
                            marginTop: "-4rem"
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
    const { country, address, photo, email, phoneNumber } = office;

    return (
        <Paper
            component={m.div}
            whileHover="hover"
            sx={{
                borderRadius: 2,
                overflow: 'hidden',
                '&:hover': {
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
                <Typography variant="h5" sx={{ mb: 0.5, cursor: "pointer" }}>
                    {country}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, fontSize: "16px" }}>
                    {address}
                </Typography>
                <Typography variant="h6" sx={{ mt: 0.5, fontSize: "16px" }}>
                    <button type='button'> {email}</button>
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
    office: PropTypes.shape({
        address: PropTypes.string,
        country: PropTypes.string,
        email: PropTypes.string,
        phoneNumber: PropTypes.string,
        photo: PropTypes.string,
    }),
};
