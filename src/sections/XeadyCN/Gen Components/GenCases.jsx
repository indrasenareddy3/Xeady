import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import GenCard from './GenCard';


// ----------------------------------------------------------------------

export default function GenCases({ plans }) {
    return (
        <Container
            sx={{
      
                pb: { xs: 5, md: 10 },
                
            }}
        >
            <Stack sx={{ textAlign: 'center' }} spacing={2}>
                <Typography variant='h2'>
                    Generative AI Use Cases
                </Typography>
                {/* <Typography variant='body' sx={{ color: "text.secondary", fontSize: "19px", fontFamily: "sans-serif" }}>
                    Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                </Typography> */}
            </Stack>

            <Box
                sx={{
                    gap: 4,
                    display: 'grid',
                    alignItems: 'center',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(2, 1fr)',
                    },
                    marginTop: "3rem"
                }}
            >
                {plans.map((plan) => (
                    <GenCard key={plan.license} plan={plan} />
                ))}
            </Box>
        </Container>
    );
}

GenCases.propTypes = {
    plans: PropTypes.array,
};
