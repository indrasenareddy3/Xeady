import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import { _mock } from 'src/_mock';


// ----------------------------------------------------------------------

const IMAGES = [...Array(4)].map((_, index) => _mock.image.travel(index + 2));

const SUMMARY = [
  { name: 'Air tickets sold', number: 130 },
  { name: 'Tours booked', number: 196 },
  { name: 'Site visitors', number: 10679 },
  { name: 'Verified hotels', number: 877 },
];

// ----------------------------------------------------------------------

export default function SujanaAbout() {
  const smUp = useResponsive('up', 'sm');

  return (
    <Container
      sx={{
        overflow: 'hidden',
        py: 5,
      }}
    >
      <Stack
        spacing={3}
        sx={{
          mx: 'auto',
          maxWidth: 560,
          textAlign: 'center',
          pb: { xs: 5, md: 10 },
        }}
      >
        <Typography variant="h1">About us</Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Driving operational excellence through tailored IT solutions for government and private
          sectors.
        </Typography>
      </Stack>

      {/* <Grid container spacing={3}>
        {(smUp ? IMAGES : IMAGES.slice(0, 1)).map((img, index) => (
          <Grid key={img} xs={12} sm={6} md={index === 0 ? 6 : 2}>
            <Image alt={img} src={img} sx={{ height: 350, borderRadius: 2, width: 1 }} />
          </Grid>
        ))}
      </Grid> */}

      {/* <Box
        sx={{
          rowGap: 5,
          columnGap: 3,
          display: 'grid',
          textAlign: 'center',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          pt: { xs: 5, md: 10 },
          pb: 10,
        }}
      >
        {SUMMARY.map((value) => (
          <Stack key={value.name} spacing={1}>
            <Typography variant="h2">
              <CountUp
                start={value.number / 5}
                end={value.number}
                formattingFn={(newValue) => fShortenNumber(newValue)}
              />

              <Typography
                variant="h4"
                component="span"
                sx={{ verticalAlign: 'top', ml: 0.5, color: 'primary.main' }}
              >
                +
              </Typography>
            </Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {value.name}
            </Typography>
          </Stack>
        ))}
      </Box> */}

      <Grid
        container
        spacing={{ xs: 5, md: 3 }}
        justifyContent="space-between"
        sx={{
          textAlign: { xs: 'center', md: 'left' },
        }}
      >
        <Grid xs={12} md={6} lg={5}>
          <img
            src="https://img.freepik.com/premium-vector/business-idea-isolated-cartoon-vector-illustrations_107173-21768.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid"
            alt="About"
          />
        </Grid>

        <Grid xs={12} md={6} lg={6}>
          <Typography variant="h4" paragraph>
            Transforming IT Operations for Superior Efficiency and Seamless Integration{' '}
          </Typography>

          <Typography sx={{ color: 'text.secondary' ,fontSize:"18px"}}>
            Sujana is a platform that offers comprehensive manpower and infrastructure solutions
            specifically tailored for IT-enabled projects across a variety of sectors. With a robust
            client base that includes both prestigious government utilities and private
            organizations, Sujana has built a reputation for capability, reliability, and quality
            service.
            <br />
            <br />
            Sujana is dedicated to enhancing and mobilizing the IT aspects of any project. We focus
            on ensuring that all IT operations run smoothly and integrate seamlessly with the
            existing workflows and processes of our clients. This commitment ensures that clients
            can achieve operational efficiency and improve their overall business performance.
          </Typography>
        </Grid>
      </Grid>
    </Container>
  );
}
