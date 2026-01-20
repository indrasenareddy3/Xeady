import { Stack, Container, Typography } from '@mui/material';

// import BtnService from "../ServiceComponents/BtnService";
import MarketingLandingServices from 'src/sections/_marketing/landing/marketing-landing-services';

export default function GetMore() {
  return (
    <main style={{ padding: '3rem' }}>
      <Container>
        <Stack sx={{ textAlign: 'center' }} spacing={3}>
          <Typography variant="h2">Why Hiring Dedicated Developers From Us?</Typography>
          <Typography variant="h3">You Get More</Typography>
        </Stack>
        <Container style={{ padding: '3rem' }}>
          <MarketingLandingServices />
        </Container>
      </Container>
    </main>
  );
}
