import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import BusinessCards from './BusinessCards';

// ----------------------------------------------------------------------

export default function Business() {
  return (
    <Container
      sx={{
        pt: 8,
        pb: { xs: 8, md: 10 },
      }}
    >
      <Stack sx={{ mb: 8 }}>
        <Typography
          variant="h6"
          sx={{
            mt: 3,
            mx: 'auto',
            opacity: 0.72,
            maxWidth: 580,
            textAlign: 'center',
            fontSize: '17px',
          }}
        >
          Our Solutions
        </Typography>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          Accelerate every part of your business
        </Typography>
        <Typography
          variant="body2"
          sx={{
            mx: 'auto',
            opacity: 0.72,
            maxWidth: 580,
            textAlign: 'center',
            fontSize: '17px',
            color: 'text.secondary',
          }}
        >
          We craft innovative solutions that drive success, one satisfied client at a time. Discover
          how our expertise transforms businesses.
        </Typography>
      </Stack>

      <BusinessCards />
    </Container>
  );
}
