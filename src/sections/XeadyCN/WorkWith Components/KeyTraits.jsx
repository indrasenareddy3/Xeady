import { Stack, Container, Typography } from '@mui/material';

import TraitCards from './TraitCards';

export default function KeyTraits() {
  return (
    <main style={{ padding: '4rem' }}>
      <Container>
        <Stack sx={{ textAlign: 'center' }} spacing={5}>
          <Typography variant="h2">Key Traits</Typography>
          <Typography variant="body" sx={{ fontSize: '19px' }}>
            Effective teamwork, communication, adaptability, problem-solving skills, and leadership
            potential is among the essential qualities that hiring managers search for in
            candidates. Interviews are used to evaluate these in order to create effective teams.
          </Typography>
          <Typography variant="body" sx={{ fontSize: '19px' }}>
            <b> Here are some key traits we screen for: </b>
          </Typography>
          <TraitCards />
        </Stack>
      </Container>
    </main>
  );
}
