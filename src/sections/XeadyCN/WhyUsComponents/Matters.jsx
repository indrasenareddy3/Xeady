import { Stack, Container, Typography } from '@mui/material';

import BtnService from '../ServiceComponents/BtnService';

export default function Matters() {
  return (
    <main style={{ padding: '5rem', backgroundColor: '#f9f9f9' }}>
      <Container>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          Why It Matters
        </Typography>
        <br />
        <br />
        <Stack sx={{ marginLeft: '13rem' }} spacing={3}>
          <Typography>
            <Stack direction="row" spacing={3}>
              <Typography>
                <img
                  src="https://www.capitalnumbers.com/images/webp/common/cheaper-and-better-icon-1.webp"
                  alt=""
                />
              </Typography>
              <Typography>
                <b style={{ fontSize: '29px' }}>Ten Hours Buffer</b>
              </Typography>
            </Stack>
          </Typography>
          <Typography sx={{ fontSize: '19px' }}>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget
            dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
            nascetur ridiculus mus.
          </Typography>
        </Stack>
        <br />
        <br />
        <Stack sx={{ marginLeft: '13rem' }} spacing={3}>
          <Typography>
            <Stack direction="row" spacing={3}>
              <Typography>
                <img
                  src="https://www.capitalnumbers.com/images/webp/common/cheaper-and-better-icon-1.webp"
                  alt=""
                />
              </Typography>
              <Typography>
                <b style={{ fontSize: '29px' }}>Ten Hours Buffer</b>
              </Typography>
            </Stack>
          </Typography>
          <Typography sx={{ fontSize: '19px' }}>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget
            dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
            nascetur ridiculus mus.
          </Typography>
        </Stack>
        <br />
        <br />
        <Stack sx={{ marginLeft: '13rem' }} spacing={3}>
          <Typography>
            <Stack direction="row" spacing={3}>
              <Typography>
                <img
                  src="https://www.capitalnumbers.com/images/webp/common/cheaper-and-better-icon-1.webp"
                  alt=""
                />
              </Typography>
              <Typography>
                <b style={{ fontSize: '29px' }}>Ten Hours Buffer</b>
              </Typography>
            </Stack>
          </Typography>
          <Typography sx={{ fontSize: '19px' }}>
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget
            dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
            nascetur ridiculus mus.
          </Typography>
        </Stack>
        <BtnService />
      </Container>
    </main>
  );
}
