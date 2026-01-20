import { Grid, Stack, Container, Typography } from '@mui/material';

import I1 from 'src/assets/data/Images2/IG1.png';
import I2 from 'src/assets/data/Images2/IG2.jpg';
import I3 from 'src/assets/data/Images2/IG3.png';
import I4 from 'src/assets/data/Images2/IG4.png';
import I5 from 'src/assets/data/Images2/IG5.png';
import cm from 'src/assets/data/Images2/cmmi.jpg';

export default function Awards() {
  return (
    <Container
      sx={{
        py: { xs: 5, md: 10 },
      }}
    >
      <Stack sx={{ textAlign: 'center' }} spacing={3}>
        <Typography variant="h2">Quality Certifications</Typography>
        <Typography variant="body" sx={{ fontSize: '18px', color: 'text.secondary' }}>
          At Xeady, Quality is our commitment to deliver as per the standards through continuous
          improvement in product life cycle, need assessment, on time delivery, reliability and
          security for all product and service line. We have CMMI level 3 for software development
          and ISO 9001:2015 Quality Management Standards for services. Our software development is
          inline and executed as per CMMI level 3 defined processes and services are rendered on ISO
          20000:1 Information Technology Service Management Standards.
        </Typography>
      </Stack>
      <br />
      <br />
      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={6} sm={4} md={2}>
          <img
            src={cm}
            alt="cmmi"
            style={{ width: '80%', height: 'auto' }}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <img src={I1} alt="cmmi" style={{ width: '50%', height: 'auto' }} />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <img src={I2} alt="cmmi" style={{ width: '50%', height: 'auto' }} />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <img src={I3} alt="cmmi" style={{ width: '50%', height: 'auto' }} />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <img src={I4} alt="cmmi" style={{ width: '50%', height: 'auto' }} />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <img src={I5} alt="cmmi" style={{ width: '50%', height: 'auto' }} />
        </Grid>
      </Grid>
    </Container>
  );
}
