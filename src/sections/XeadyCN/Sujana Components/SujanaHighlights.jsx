import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Bulb from 'src/assets/logo/Bulb.png';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

const BENEFITS = [
  {
    title: '1Lakh Meters Read till date',
    description: 'This is the description for Section 1.',
    iconColor: 'primary',
  },
  {
    title: '1Billion of Revenue Collected',
    description: 'This is the description for Section 2.',
    iconColor: 'success',
  },
  {
    title: 'Deployed about 1Lakh Man Power across various DISCOMs',
    description: 'This is the description for Section 4.',
    iconColor: 'success',
  },
  {
    title: '100+ offices set up',
    description: 'This is the description for Section 3.',
    iconColor: 'primary',
  },
  {
    title: 'Operational efficiency over 99%',
    description: 'This is the description for Section 5.',
    iconColor: 'primary',
  },
  {
    title: '1Lakh staff deployed',
    description: 'This is the description for Section 6.',
    iconColor: 'success',
  },
  {
    title: 'Generating 1 Crore revenue every hour for DISCOMs',
    description: 'This is the description for Section 10.',
    iconColor: 'success',
  },
  {
    title: '50k networking points achieved',
    description: 'This is the description for Section 8.',
    iconColor: 'success',
  },
  {
    title: 'Six utility Meters read every second',
    description: 'This is the description for Section 9.',
    iconColor: 'primary',
  },
  {
    title: '20k IT assets managed',
    description: 'This is the description for Section 7.',
    iconColor: 'primary',
  },
  {
    title: 'Delivering 1Lakh bills every day',
    description: 'This is the description for Section 11.',
    iconColor: 'primary',
  },
  {
    title: '10 million revenue collection done every day',
    description: 'This is the description for Section 12.',
    iconColor: 'success',
  },
];

// ----------------------------------------------------------------------

export default function MarketingServicesBenefits() {
  const radius = 330; // Decreased radius for closer spacing
  const angleStep = 360 / BENEFITS.length; // Calculate angle step based on number of benefits

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
        py: { xs: 10, md: 15 },
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Our Highlights Heading */}
      <Typography
        variant="h2"
        sx={{
          textAlign: 'center',
          mb: { xs: 1, md: 13, mt: -3 },
        }}
      >
        Our Highlights
      </Typography>

      <Container sx={{ position: 'relative', width: '100%', height: '690px' }}>
        {/* Central Image with animation */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1,
            animation: 'pulse 5s infinite',
          }}
        >
          <Image alt="center-image" src={Bulb} />
        </Box>

        {BENEFITS.map((benefit, index) => {
          const angle = angleStep * index;
          const x = radius * Math.cos((angle * Math.PI) / 180);
          const y = radius * Math.sin((angle * Math.PI) / 180);

          let customStyles = {};

          // Apply custom styles for specific benefits
          if (benefit.title === '20k IT assets managed') {
            customStyles = { top: `calc(50% + ${y - 50}px)`, left: `calc(50% + ${x}px)` };
          } else if (benefit.title === '100+ offices set up') {
            customStyles = { top: `calc(50% + ${y + 50}px)`, left: `calc(50% + ${x}px)` };
          } else {
            customStyles = { top: `calc(50% + ${y}px)`, left: `calc(50% + ${x}px)` };
          }

          return (
            <BenefitItem
              key={benefit.title}
              benefit={benefit}
              index={index}
              sx={{
                position: 'absolute',
                transform: 'translate(-50%, -50%) scale(0.9)',
                animation: `fadeInUp 0.8s ease ${index * 0.1}s forwards`,
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'translate(-50%, -50%) scale(1.05)',
                  boxShadow: 5,
                },
                ...customStyles,
              }}
            />
          );
        })}
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

function BenefitItem({ benefit, sx }) {
  const { title } = benefit;

  return (
    <Stack
      spacing={2}
      sx={{
        textAlign: 'center',
        p: 2,
        borderRadius: 2,
        bgcolor: 'background.paper',
        boxShadow: 3,
        width: '220px',
        height: 'auto',
        ...sx,
      }}
    >
      <Typography variant="h6">{title}</Typography>
    </Stack>
  );
}

BenefitItem.propTypes = {
  benefit: PropTypes.shape({
    title: PropTypes.string.isRequired,
  }).isRequired,
  sx: PropTypes.object,
};

// Keyframes for animations
// const styles = {
//   '@keyframes fadeInUp': {
//     '0%': {
//       opacity: 0,
//       transform: 'translateY(30px)',
//     },
//     '100%': {
//       opacity: 1,
//       transform: 'translateY(0)',
//     },
//   },
//   '@keyframes pulse': {
//     '0%': {
//       transform: 'scale(1)',
//     },
//     '50%': {
//       transform: 'scale(1.05)',

//     },
//     '100%': {
//       transform: 'scale(1)',
//     },
//   },
// };


