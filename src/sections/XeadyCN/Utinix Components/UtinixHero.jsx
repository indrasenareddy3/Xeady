import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Inno from 'src/assets/data/Images2/UTAI.jpg';

// ----------------------------------------------------------------------
const backgroundImage = Inno;

export default function UtinixHero() {
  return (
    <Box sx={{ minHeight: '100vh', position: 'relative', marginTop: '5rem' }}>
      {/* Background Image with Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.9)), url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: -1,
        }}
      />

      {/* Text Content */}
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          width: '100%',
          px: { xs: 2, md: 0 },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: 'grey',
            textAlign: 'center',
            mt: '15rem',
            fontSize: '19px',
            fontWeight: '500',
          }}
        >
          Utinix
        </Typography>

        <Typography variant="h2" sx={{ color: '#fff', textAlign: 'center', maxWidth: 800 }}>
          Revolutionizing <span style={{ color: '#FF5722' }}>Utility Management</span> with Advanced{' '}
          <span style={{ color: '#FF5722' }}>AI</span> and Integrated{' '}
          <span style={{ color: '#FF5722' }}>Meter Analytics</span>
        </Typography>
      </Stack>
    </Box>
  );
}
