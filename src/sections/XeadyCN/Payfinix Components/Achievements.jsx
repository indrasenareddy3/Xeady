import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { fShortenNumber } from 'src/utils/format-number';

import Image from 'src/components/image';
import CountUp from 'src/components/count-up';

// ----------------------------------------------------------------------

const SUMMARY1 = [
  {
    total: 50,
    description: 'Finance-based applications successfully integrated. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/7688/7688700.png',
  },
  {
    total: 500000000,
    description: ' Payment collections processed. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/1019/1019607.png',
  },
  {
    total: 500,
    description: ' POS machines delivered and operational. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/2645/2645228.png',
  },
  {
    total: 100000,
    description: 'Penny drop transactions completed. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/17383/17383531.png',
  },
  {
    total: 80,
    description: 'Kiosks deployed nationwide ',
    icon: 'https://cdn-icons-png.flaticon.com/128/14669/14669125.png',
  },
  {
    total: 50000,
    description: 'Collection agents actively using our smart wallet solution',
    icon: 'https://cdn-icons-png.flaticon.com/128/506/506185.png',
  },
];

// ----------------------------------------------------------------------

export default function Achievements() {
  return (
    <Container
      sx={{
        textAlign: 'center',
        py: { xs: 5, md: 10 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          mx: 'auto',
          maxWidth: 480,
          mb: { xs: 8, md: 10 },
        }}
      >
        <Typography variant="h2">Our Achievements</Typography>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 8, md: 3 },
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
        }}
      >
        {SUMMARY1.map((value) => (
          <Stack key={value.description} spacing={1}>
            <Image
              alt={value.icon}
              src={value.icon}
              sx={{ mb: 3, width: 65, height: 65, mx: 'auto' }}
            />

            <Typography variant="h3">
              <CountUp
                start={value.total / 5}
                end={value.total}
                formattingFn={(newValue) => fShortenNumber(newValue).toUpperCase()}
              />
            </Typography>

            <Typography sx={{ color: 'text.secondary' }}> {value.description} </Typography>
          </Stack>
        ))}
      </Box>
    </Container>
  );
}
