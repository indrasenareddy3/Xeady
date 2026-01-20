import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import SvgColor from 'src/components/svg-color';
// import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

const COLORS = ['primary', 'secondary', 'success', 'warning', 'primary'];

const SERVICES = [
  {
    name: 'Dedicated Developer +',
    icon: 'https://cdn-icons-png.flaticon.com/128/2704/2704022.png',
    content:
      ' Recruit knowledgeable developers that are committed to your project, guaranteeing excellent work and targeted attention to your particular requirements for best possible outcomes.',
    path: paths.marketing.services,
  },
  {
    name: 'Your Deadlines = Our Deadlines +',
    icon: 'https://cdn-icons-png.flaticon.com/128/439/439398.png',
    content:
      'Our commitment to achieving your deadlines timely is demonstrated by the prompt delivery of the each project milestone, and which we always proudly guarantee .',
    path: paths.marketing.services,
  },
  {
    name: '10 Hours Buffer +',
    icon: 'https://cdn-icons-png.flaticon.com/128/3503/3503407.png',
    content:
      'Take advantage of an extra 10 hours per month for last-minute adjustments and requirements, offering flexibility. This buffer time enables last-minute changes without impacting the project.',
    path: paths.marketing.services,
  },
  {
    name: 'Project Coordinator +',
    icon: 'https://cdn-icons-png.flaticon.com/128/14106/14106174.png',
    content:
      'A project coordinator keeps everything on schedule by organizing the workflow, guaranteeing smooth communication and effectively completing all the needs of the project.',
    path: paths.marketing.services,
  },
];

// ----------------------------------------------------------------------

export default function MarketingLandingServices() {
  return (
    <Container
      sx={{
        py: { xs: 5, md: 10 },
        marginLeft: '4rem',
      }}
    >
      {/* <Stack
        spacing={3}
        sx={{
          maxWidth: 480,
          mb: { xs: 8, md: 5 },
          mx: { xs: 'auto', md: 'unset' },
          textAlign: { xs: 'center', md: 'unset' },
        }}
      >
        <Typography variant="overline" sx={{ color: 'text.disabled' }}>
          Our Services
        </Typography>

        <Typography variant="h2">We Provide</Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
        </Typography>
      </Stack> */}

      <Box
        sx={{
          gap: 4,
          display: 'grid',
          alignItems: 'center',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          marginLeft: '-8rem',
          marginTop: '-4rem',
        }}
      >
        {SERVICES.map((service, index) => (
          <ServiceItem key={service.name} service={service} index={index} />
        ))}
      </Box>
    </Container>
  );
}

// ----------------------------------------------------------------------

function ServiceItem({ service, index }) {
  const { name, icon, content } = service;

  return (
    <Card
      sx={{
        px: 4,
        py: 5,

        // ...(index === 1 && {
        //   py: { xs: 5, md: 8 },
        // }),
      }}
    >
      <SvgColor
        src={icon}
        sx={{
          width: 88,
          height: 88,
          mx: 'auto',
          color: (theme) => theme.palette[COLORS[index]].main,
        }}
      />

      <Stack spacing={2} sx={{ my: 5 }}>
        <Typography variant="h5">{name}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '17px' }}>
          {content}
        </Typography>
      </Stack>
    </Card>
  );
}

ServiceItem.propTypes = {
  index: PropTypes.number,
  service: PropTypes.shape({
    name: PropTypes.string,
    path: PropTypes.string,
    content: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  }),
};
