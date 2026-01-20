import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import ITB from 'src/assets/data/Images2/ITB.jpg';

// ----------------------------------------------------------------------
const backgroundImage = ITB;

export default function SujanaHero() {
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
        <Typography variant='h5'
          sx={{
            color: 'grey',
            textAlign: 'center',
            mt: '15rem',
            fontSize: '19px',
            fontWeight: '500',
          }}
        >
          Sujana Business Support
        </Typography>

        <Typography variant="h2" sx={{ color: '#fff', textAlign: 'center', maxWidth: 800 }}>
          Empowering{' '}
          <Box component="span" sx={{ color: 'primary.main  ' }}>
            IT-enabled projects
          </Box>{' '}
          with{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            Manpower
          </Box>{' '}
          and{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            Infrastructure solutions
          </Box>
        </Typography>
      </Stack>
    </Box>
  );
}
