import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { _testimonials } from 'src/_mock';

import CaseStudyCards from 'src/sections/XeadyCN/Case Components/CaseStudyCards';

import MarketingTestimonial from '../testimonial/marketing-testimonial';

// ----------------------------------------------------------------------

export default function MarketingCaseStudiesView() {
  return (
    <>
      <Container>
        <Stack
          spacing={3}
          sx={{
            py: 5,
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
          <Typography sx={{ textAlign: 'center', marginTop: '2rem' }} variant="h2">
            {' '}
            Case Studies
          </Typography>

          {/* <Typography sx={{ color: 'text.secondary' }}>
            Nullam tincidunt adipiscing enim.
            <br /> Mauris sollicitudin fermentum libero.
          </Typography> */}
        </Stack>

        {/* <MarketingCaseStudyList caseStudies={_caseStudies} /> */}
        <CaseStudyCards />
      </Container>

      <MarketingTestimonial testimonials={_testimonials} />

      {/* <BlogMarketingLatestPosts posts={_marketingPosts.slice(0, 4)} /> */}

      {/* <MarketingLandingFreeSEO />

      <MarketingNewsletter /> */}
    </>
  );
}
