import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import Logo from 'src/assets/logo/Product.png';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

const BENEFITS = [
  {
    title: 'Quickly bring devices under management',
    description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi.',
    iconColor: 'primary',
  },
  {
    title: 'Intuitive dashboard with an easy to use interface',
    description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi.',
    iconColor: 'success',
  },
  {
    title: 'Ensure devices are compliant with policies',
    description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi.',
    iconColor: 'secondary',
  },
  {
    title: 'Troubleshoot devices in real time',
    description: 'Suspendisse enim turpis, dictum sed, iaculis a, condimentum nec, nisi.',
    iconColor: 'secondary', // Keep as is, but we'll add the color condition in the rendering
  },
];

// ----------------------------------------------------------------------

export default function KeyProduct() {
  const mdUp = useResponsive('up', 'md');

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
        py: { xs: 10, md: 15 },
      }}
    >
      <Container>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          Manage your Mobile devices using Advanced Mobile Device Management with Crux UEM{' '}
        </Typography>

        <Box
          sx={{
            display: 'grid',
            alignItems: 'center',
            gap: { xs: 4, md: 8 },
            gridTemplateColumns: { md: 'repeat(3, 1fr)' },
            mt: 5,
          }}
        >
          <Stack spacing={{ xs: 4, md: 10 }}>
            {BENEFITS.slice(0, 2).map((benefit, index) => (
              <BenefitItem key={benefit.title} benefit={benefit} index={index} reverse />
            ))}
          </Stack>

          {mdUp && <Image alt="benefits" src={Logo} />}

          <Stack spacing={{ xs: 4, md: 10 }}>
            {BENEFITS.slice(-2).map((benefit, index) => (
              <BenefitItem key={benefit.title} benefit={benefit} index={index + 2} />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

function BenefitItem({ benefit, reverse, index }) {
  const { title, iconColor } = benefit;

  const dotColor = index === 3
    ? 'warning' // Apply different color for the fourth dot
    : iconColor;

  return (
    <Stack
      spacing={1}
      direction={{ xs: 'row', md: reverse ? 'row-reverse' : 'row' }}
      sx={{
        ...(reverse && {
          textAlign: { md: 'right' },
        }),
        ...(index === 1 && {
          pl: { md: 6 },
          ...(reverse && {
            pl: { md: 0 },
            pr: { md: 6 },
          }),
        }),
      }}
    >
      <Box
        sx={{
          m: 1,
          width: 16,
          height: 16,
          flexShrink: 0,
          borderRadius: '50%',
          background: (theme) =>
            `linear-gradient(to bottom, ${theme.palette[dotColor].light}, ${theme.palette[dotColor].main})`,
        }}
      />

      <Stack spacing={1}>
        <Typography variant="h6">{title}</Typography>
      </Stack>
    </Stack>
  );
}

BenefitItem.propTypes = {
  benefit: PropTypes.shape({
    description: PropTypes.string,
    iconColor: PropTypes.string,
    title: PropTypes.string,
  }),
  index: PropTypes.number,
  reverse: PropTypes.bool,
};
