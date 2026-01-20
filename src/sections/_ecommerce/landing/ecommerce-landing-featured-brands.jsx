import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

export default function EcommerceLandingFeaturedBrands() {
  return (
    <Container
      sx={{
        py: { xs: 5, md: 8 },
      }}
    >
      <Typography
        variant="h2"
        sx={{
          mb: 8,
          textAlign: 'center',
        }}
      >
        Choose From Our Specific Engagement Models
      </Typography>
      <Typography
        sx={{
          textAlign: 'center',
          fontSize: '19px',
          marginTop: '-3rem',
          fontFamily: 'sans-serif',
          color: 'text.secondary',
        }}
      >
        Here Follows Our Wide Rage of Engagement Models to Create Success Together{' '}
      </Typography>
      <br />
      <br />

      <Grid container spacing={5}>
        <Grid xs={12} md={6} lg={6}>
          <BrandInfo
            logo={
              <SvgColor
                src="https://cdn-icons-png.flaticon.com/128/1584/1584808.png"
                color="info"
                sx={{
                  width: 64,
                  height: 64,
                  mx: 'auto',
                  bgcolor: 'primary.main',
                }}
              />
            }
            name="Time and Material "
            description="  Our time and material model allow the clients to pay only for the actual time and resources used by the development team that makes it ideal for projects with shifting needs."
            path="#"
            sx={{ height: 1 }}
          />
        </Grid>
        <Grid xs={12} md={6} lg={6}>
          <BrandInfo
            logo={
              <SvgColor
                src="https://cdn-icons-png.flaticon.com/128/13380/13380401.png"
                color="info"
                sx={{
                  width: 64,
                  height: 64,
                  mx: 'auto',
                  bgcolor: 'primary.main',
                }}
              />
            }
            name="Time and Material with a Cap"
            description=" Applying our time and material with a cap technique brings you accurate billing and expense management facility to pay within the budget and in schedule for achieving top-notch results."
            path="#"
            sx={{ height: 1 }}
          />
        </Grid>
        <Grid xs={12} md={6} lg={6}>
          <BrandInfo
            logo={
              <SvgColor
                src="/assets/icons/ic_real_time.svg"
                color="info"
                sx={{
                  width: 64,
                  height: 64,
                  mx: 'auto',
                  bgcolor: 'primary.main',
                }}
              />
            }
            name="Staff Augmentation"
            description=" We engage expert professionals to perform specific tasks and enhance the strength of your team. This gives you freedom to obtain specialized knowledge and expand your workforce as needed."
            path="#"
            sx={{ height: 1 }}
          />
        </Grid>
        <Grid xs={12} md={6} lg={6}>
          <BrandInfo
            logo={
              <SvgColor
                src="https://cdn-icons-png.flaticon.com/128/1570/1570102.png"
                color="info"
                sx={{
                  width: 64,
                  height: 64,
                  mx: 'auto',
                  bgcolor: 'primary.main',
                }}
              />
            }
            name="Dedicated Development Team"
            description=" We provide the dedicated team of experts to focus on your project. Our staff guarantees consistency and understanding of your objectives and they dedicatedly attend to your needs."
            path="#"
            sx={{ height: 1 }}
          />
        </Grid>

        {/* <Grid xs={12} md={8}>
          <Box
            gap={3}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
            }}
          >
            {_products.slice(4, 8).map((product) => (
              <EcommerceProductItemFeaturedByBrand key={product.id} product={product} />
            ))}
          </Box>
        </Grid> */}
      </Grid>
    </Container>
  );
}

// ----------------------------------------------------------------------

function BrandInfo({ logo, name, description, path, sx, ...other }) {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        p: 5,
        borderRadius: 2,
        textAlign: 'center',
        border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
        ...sx,
      }}
      {...other}
    >
      {logo}

      <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
        {name}
      </Typography>

      <Typography
        variant="body2"
        sx={{ color: 'text.secondary', fontSize: '19px', fontFamily: 'sans-serif' }}
      >
        {description}
      </Typography>

      {/* <Button
        type="button"
        component={RouterLink}
        href={path}
        color="inherit"
        endIcon={<Iconify icon="carbon:chevron-right" />}
        sx={{ mt: 5 }}
      >
        More Details
      </Button> */}
    </Stack>
  );
}

BrandInfo.propTypes = {
  logo: PropTypes.node,
  sx: PropTypes.object,
  name: PropTypes.string,
  path: PropTypes.string,
  description: PropTypes.string,
};
