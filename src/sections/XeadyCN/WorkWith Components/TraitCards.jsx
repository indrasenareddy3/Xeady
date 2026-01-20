import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const SERVICES = [
  {
    title: 'Strong Development Skills',
    description:
      '  Navigating the Strong Development Skills Landscape. Learn the Secrets to Becoming Successful in Technical Positions and Advance Your Knowledge. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/2613/2613158.png',
  },
  {
    title: 'Logical Aptitude',
    description:
      'Taking Control of the Logical Ability Domain and Developing Your Problem-Solving Skills for Success. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/3078/3078951.png',
  },
  {
    title: 'Responsibility',
    description:
      '  Consider the Significance of Accountability and Establish a Deep Sensation of Personal Responsibility for Your Own Advancement. ',
    icon: 'https://cdn-icons-png.flaticon.com/128/4371/4371336.png',
  },
  {
    title: 'Transparency',
    description:
      'Developing Trust and Acknowledging the Transparency to Encourage Effective Communication and Collaboration among the employees and the clients.',
    icon: 'https://cdn-icons-png.flaticon.com/128/593/593369.png',
  },
  {
    title: 'Creativity',
    description:
      'Unlocking the Power of Creativity to Innovate, Design, and Approach Challenges with Unique Perspectives, Paving the Way for Success in Any.',
    icon: 'https://cdn-icons-png.flaticon.com/128/2857/2857433.png',
  },
  {
    title: 'Adaptability',
    description:
      'Mastering the Art of Adaptability to Thrive in Dynamic Environments, Adjust to New Challenges, and Achieve Lasting Success in Your Career.',
    icon: 'https://cdn-icons-png.flaticon.com/128/5271/5271513.png',
  },
];

// ----------------------------------------------------------------------

export default function TraitCards() {
  return (
    <Container
      sx={{
        textAlign: 'center',
        pt: { xs: 5, md: 10 },
        pb: { xs: 10, md: 15 },
      }}
    >
      {/* <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    maxWidth: 480,
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                }}
            >
                Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
            </Typography> */}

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
            <SvgColor
              src={value.icon}
              color="info"
              sx={{
                width: 64,
                height: 64,
                mx: 'auto',
                bgcolor: 'primary.main',
              }}
            />

            <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
              {value.title}
            </Typography>

            <Typography
              sx={{ color: 'text.secondary', fontFamily: 'sans-serif', fontSize: '18px' }}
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
