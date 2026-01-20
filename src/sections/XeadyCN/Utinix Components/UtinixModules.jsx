import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import UM1 from 'src/assets/data/Images2/UM1.webp';
import UM2 from 'src/assets/data/Images2/UM2.webp';
import UM3 from 'src/assets/data/Images2/UM3.webp';
import UM4 from 'src/assets/data/Images2/UM4.webp';
import UM5 from 'src/assets/data/Images2/UM5.webp';
import UM6 from 'src/assets/data/Images2/UM6.webp';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

export default function UtinixModules({ caseStudies }) {
  return (
    <Container
      sx={{
        overflow: 'hidden',
        pt: { xs: 5, md: 10 },
        pb: 10,
      }}
    >
      <Stack
        spacing={3}
        sx={{
          textAlign: 'center',
        }}
      >
        <Typography variant="h2">Our Modules</Typography>
      </Stack>

      <Grid
        container
        spacing={3}
        sx={{
          py: { xs: 8, md: 10 },
        }}
      >
        {/* Render all the case studies */}
        {caseStudies.map((caseStudy, index) => (
          <Grid key={index} xs={12} md={6}>
            <LargeItem
              caseStudy={{
                ...caseStudy,
                coverUrl: getCoverUrl(index), // Hard-code the image URLs based on index
              }}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

UtinixModules.propTypes = {
  caseStudies: PropTypes.array,
};

// ----------------------------------------------------------------------

function getCoverUrl(index) {
  // Hardcoded URLs for the images
  const coverUrls = [UM1,UM3, UM2, UM4, UM5, UM6];

  return coverUrls[index % coverUrls.length]; // Ensure it cycles through if more items exist
}

function LargeItem({ caseStudy }) {
  return (
    <Paper
      sx={{
        display: 'grid',
        borderRadius: 2,
        boxShadow: (theme) => theme.customShadows.z24,
        gridTemplateColumns: {
          xs: 'repeat(1, 1fr)',
          md: 'repeat(2, 1fr)',
        },
      }}
    >
      <Box sx={{ p: 0.75 }}>
        <Image alt="cover" src={caseStudy.coverUrl} ratio="3/4" sx={{ borderRadius: 2 }} />
      </Box>

      <Stack alignItems="flex-end" justifyContent="space-between" sx={{ p: 3, pt: 2, height: 1 }}>
        <div>
          <Typography variant="h4" sx={{ mt: 1, mb: 2 }}>
            {caseStudy.title}
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {caseStudy.description}
          </Typography>
        </div>
      </Stack>
    </Paper>
  );
}

LargeItem.propTypes = {
  caseStudy: PropTypes.shape({
    category: PropTypes.string,
    coverUrl: PropTypes.string,
    description: PropTypes.string,
    title: PropTypes.string,
  }),
};
