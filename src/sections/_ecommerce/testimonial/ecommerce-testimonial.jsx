import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { _testimonials1 } from 'src/_mock';

import TestimonialItem from './ecommerce-testimonial-item';

// ----------------------------------------------------------------------

export default function EcommerceTestimonial() {
  return (
    <Container
      sx={{
        pt: 8,
        pb: { xs: 8, md: 10 },
      }}
    >
      <Stack sx={{ mb: 8 }}>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          Our Solutions
        </Typography>
        <Typography
          variant="body2"
          sx={{
            mt: 3,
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

      <Grid container spacing={3}>
        {_testimonials1.map((testimonial) => (
          <Grid item xs={12} sm={6} md={4} key={testimonial.id}>
            <Box sx={{ px: 1.5 }}>
              <TestimonialItem testimonial={testimonial} />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
