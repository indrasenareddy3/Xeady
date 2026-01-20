import { Container, Typography } from '@mui/material';

export default function Section() {
  return (
    <main style={{ padding: '6rem' }}>
      <Container>
        <Typography variant="h6" sx={{ alignContent: 'center' }}>
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget
          dolor. Aenean massa. Cum sociis natoque penatibus et
        </Typography>
        <Typography variant="h6" style={{ marginLeft: '26rem' }}>
          magnis dis parturient montes.
        </Typography>
      </Container>
    </main>
  );
}
