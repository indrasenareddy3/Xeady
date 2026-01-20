import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Vid from 'src/assets/logo/Video1.mp4';

// ----------------------------------------------------------------------

export default function MarketingLandingHero() {
  return (
    <Box sx={{ minHeight: '100vh', position: 'relative', marginTop: '4rem' }}>
      {/* Background Video */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          zIndex: -2,
        }}
      >
        <Box
          component="video"
          autoPlay
          loop
          muted
          playsInline
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'translate(-50%, -50%)',
            filter: 'brightness(40%)', // Default dim effect
          }}
        >
          <source src={Vid} type="video/mp4" />
        </Box>
      </Box>

      {/* Dark Overlay for Dim Effect */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
          variant="h1"
          sx={{ color: '#fff', textAlign: 'center', maxWidth: 800, mt: '20rem' }}
        >
          <Box component="span" sx={{ color: '#fff', ml: 1 }}>
            Simplifying
          </Box>{' '}
          <Box component="span" sx={{ color: 'primary.main', ml: 1 }}>
            Business
          </Box>{' '}
        </Typography>
      </Stack>
    </Box>
  );
}
