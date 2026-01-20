import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import PlanCard from './pricing-marketing-card';

// ----------------------------------------------------------------------

export default function PricingMarketing({ plans }) {
  return (
    <Container
      sx={{
        pt: 10,
        pb: { xs: 5, md: 10 },
        padding: '5rem',
        marginBottom: '3rem',
      }}
    >
      <Stack sx={{ textAlign: 'center' }} spacing={2}>
        <Typography variant="h2">Who is this for?</Typography>
        <Typography
          variant="body"
          sx={{ fontSize: '19px', fontFamily: 'sans-serif', color: 'text.secondary' }}
        >
          For businesses with long-term development needs, try our free trial to see
          our experience and skilled. Prior to accepting a full engagement and commitment, verify
          our credentials and determine the value we can provide to your project in the long run.{' '}
        </Typography>
      </Stack>
      <br />
      <br />
      <Box
        sx={{
          gap: 4,
          display: 'grid',
          alignItems: 'center',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          },
        }}
      >
        {plans.map((plan) => (
          <PlanCard key={plan.license} plan={plan} />
        ))}
      </Box>
    </Container>
  );
}

PricingMarketing.propTypes = {
  plans: PropTypes.array,
};
