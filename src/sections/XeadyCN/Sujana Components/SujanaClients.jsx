import Box from '@mui/material/Box';
import { Stack } from '@mui/material';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Cl3 from 'src/assets/logo/Cl3.png';
import Cl5 from 'src/assets/logo/Cl5.png';
import Cl6 from 'src/assets/logo/Cl6.png';
import Cl1 from 'src/assets/logo/Cl1.jpeg';
import Cl2 from 'src/assets/logo/Cl2.jpeg';
import Cl4 from 'src/assets/logo/Cl4.jpeg';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

const Images = [
  'https://cdn-icons-png.flaticon.com/128/6291/6291313.png',
  'https://cdn-icons-png.flaticon.com/128/12450/12450938.png',
  'https://cdn-icons-png.flaticon.com/128/5579/5579344.png',
  'https://cdn-icons-png.flaticon.com/128/7568/7568486.png',
  'https://cdn-icons-png.flaticon.com/128/9085/9085934.png',
  'https://cdn-icons-png.flaticon.com/128/6137/6137008.png',
  'https://cdn-icons-png.flaticon.com/128/5759/5759705.png',
  'https://cdn-icons-png.flaticon.com/128/6291/6291313.png',
  'https://cdn-icons-png.flaticon.com/128/10086/10086806.png',
];

const SERVICES = [
  {
    title: 'Securely access emails',
    description:
      'Providing power distribution and other services, CESCOM relies on Sujana for IT support and staffing solutions.   ',
    icon: Cl1,
  },
  {
    title: 'Enforce maximum mobile security',
    description:
      'Another key utility company that benefits from our comprehensive IT and manpower solutions. ',
    icon: Cl2,
  },

  {
    title: 'Manage app life cycles',
    description:
      ' We support Pashchimanchal Vidyut Vitran Nigam Ltd. in its IT-enabled projects and infrastructure needs. ',
    icon: Cl4,
  },
  {
    title: ' Regularly audit devices and apps',
    description:
      ' West Bengal State Electricity Distribution Company Ltd., which uses our services for effective billing and customer care operations.',
    icon: Cl3,
  },
  {
    title: ' Complete mobile device management',
    description:
      ' Tata Power Central Odisha Distribution Ltd. benefits from our manpower and IT services to streamline its consumer billing and collection operations.',
    icon: Cl5,
  },
  {
    title: ' Instant and automated enrollment',
    description:
      'We provide North Bihar Power Distribution Company Ltd. and South Bihar Power Distribution Company Ltd. with various IT services, including spot billing, collection, and customer care. ',
    icon: Cl6,
  },
];

// ----------------------------------------------------------------------

export default function SujanaClients() {
  return (
    <Container
      sx={{
        textAlign: 'center',
        pt: { xs: 5, md: 10 },
        pb: { xs: 10, md: 15 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          mx: 'auto',
          maxWidth: 660,
          textAlign: 'center',
          pb: { xs: 5, md: 10 },
        }}
      >
        <Typography variant="h1">Our Esteemed Clients </Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Sujana Business Support is proud to have served a diverse range of clients, including some
          of the most respected names in the industry.
        </Typography>
      </Stack>

      <Box
        sx={{
          rowGap: 8,
          columnGap: 7.9,
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
        }}
      >
        {SERVICES.map((value) => (
          <div key={value.title}>
            <Image
              src={value.icon}
              color="info"
              sx={{
                width: 84,
                height: 84,
                mx: 'auto',
              }}
            />

            {/* <Typography variant="h4" sx={{ mt: 5, mb: 2 }}>
              {value.title}
            </Typography> */}

            <Typography
              sx={{ color: 'text.secondary', fontFamily: 'sans-serif', fontSize: '18px',mt:1 }}
            >
              {' '}
              {value.description}{' '}
            </Typography>
          </div>
        ))}
      </Box>
    </Container>
  );
}
