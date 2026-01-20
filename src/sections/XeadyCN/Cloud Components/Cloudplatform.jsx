import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Cloudprice from './Cloudprice';

// ----------------------------------------------------------------------

export default function Cloudplatform({ plans }) {
    return (
        <Container
            sx={{
                pt: 10,
                pb: { xs: 5, md: 10 },
            }}
        >

            <Typography variant='h2' sx={{ textAlign: "center" }}>Cloud Engineering Platforms We Support</Typography>
            <br /><br />


            <Box
                sx={{
                    gap: 4,
                    display: 'grid',
                    alignItems: 'center',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        md: 'repeat(3, 1fr)',
                    },
                }}
            >
                {plans.map((plan) => (
                    <Cloudprice key={plan.license} plan={plan} />
                ))}
            </Box>
        </Container>
    );
}

Cloudplatform.propTypes = {
    plans: PropTypes.array,
};
