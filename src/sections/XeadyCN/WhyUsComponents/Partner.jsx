import { Masonry } from '@mui/lab';
import { Card, Grid, Stack, Container, Typography } from '@mui/material';

import './Schedule.css';

export default function Partner() {
  return (
    <main style={{ marginTop: '5rem', padding: '4rem' }} className="Part">
      <Container>
        <Grid container>
          <Grid xs={6}>
            <Stack spacing={3} sx={{ color: 'white', marginLeft: '2rem' }}>
              <Typography variant="h2">Partner With Us For Your Next Project</Typography>
              <Typography>150+ Loreum Ipsum Loreum</Typography>
              <Typography>
                <Masonry columns={4}>
                  <img
                    src="https://www.capitalnumbers.com/images/common/clutch-global-2023-logo-optimized.png"
                    alt=""
                  />
                  <img
                    src="https://www.capitalnumbers.com/images/cheaper-and-better/header-logo-2.svg"
                    alt=""
                  />
                  <img
                    src="https://www.capitalnumbers.com/images/cheaper-and-better/header-logo-3.svg"
                    alt=""
                  />
                  <img
                    src="https://www.capitalnumbers.com/images/cheaper-and-better/header-logo-4.svg"
                    alt=""
                  />
                </Masonry>
              </Typography>
              <Typography>
                <Stack style={{ alignItems: 'center', marginTop: '3rem', marginLeft: '-14rem' }}>
                  <Typography>
                    <a className="S1" href="">
                      Or, Use this form to tell us about your needs.
                    </a>
                  </Typography>
                </Stack>
              </Typography>
            </Stack>
          </Grid>
          <Grid xs={6}>
            <Masonry sx={{ alignContent: 'center' }} spacing={1}>
              <Card
                style={{
                  height: '92%',
                  borderRadius: '2px',
                  width: '30%',
                  backgroundColor: '#0098f1',
                }}
              >
                <Stack style={{ marginLeft: '30px', marginTop: '19px', color: 'white' }}>
                  <Typography>
                    <img
                      src="https://www.capitalnumbers.com/images/cheaper-and-better/cb-icon-1.svg"
                      alt=""
                    />
                  </Typography>
                  <Typography variant="h3">2012</Typography>
                  <Typography variant="h4">Loreum</Typography>
                </Stack>
              </Card>
              <Card
                style={{
                  height: '92%',
                  borderRadius: '2px',
                  borderColor: 'green',
                  width: '30%',
                  backgroundColor: 'black',
                  border: '1px solid #0098f1',
                }}
              >
                <Stack style={{ marginLeft: '30px', marginTop: '19px', color: 'white' }}>
                  <Typography>
                    <img
                      src="https://www.capitalnumbers.com/images/cheaper-and-better/cb-icon-2.svg"
                      alt=""
                    />
                  </Typography>
                  <Typography variant="h3">2012</Typography>
                  <Typography variant="h4">Loreum</Typography>
                </Stack>
              </Card>
            </Masonry>

            <Masonry sx={{ alignContent: 'center' }} spacing={1}>
              <Card
                style={{
                  height: '92%',
                  borderRadius: '2px',
                  borderColor: 'green',
                  width: '30%',
                  backgroundColor: 'black',
                  border: '1px solid #6FC276',
                }}
              >
                <Stack style={{ marginLeft: '30px', marginTop: '19px', color: 'white' }}>
                  <Typography>
                    <img
                      src="https://www.capitalnumbers.com/images/cheaper-and-better/cb-icon-3.svg"
                      alt=""
                    />
                  </Typography>
                  <Typography variant="h3">2012</Typography>
                  <Typography variant="h4">Loreum</Typography>
                </Stack>
              </Card>
              <Card
                style={{
                  height: '92%',
                  borderRadius: '2px',
                  borderColor: 'green',
                  width: '30%',
                  backgroundColor: '#6FC276',
                }}
              >
                <Stack style={{ marginLeft: '30px', marginTop: '19px', color: 'white' }}>
                  <Typography>
                    <img
                      src="https://www.capitalnumbers.com/images/cheaper-and-better/cb-icon-4.svg"
                      alt=""
                    />
                  </Typography>
                  <Typography variant="h3">2012</Typography>
                  <Typography variant="h4">Loreum</Typography>
                </Stack>
              </Card>
            </Masonry>
          </Grid>
        </Grid>
      </Container>
    </main>
  );
}
