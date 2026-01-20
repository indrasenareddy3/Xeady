import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import { Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

import Image from 'src/components/image';

// ----------------------------------------------------------------------

export default function Offer({ product, sx, ...other }) {
  return (
    <Stack
      spacing={2}
      direction="row"
      sx={{
        p: 2,
        borderRadius: 2,
        border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
        ...sx,
      }}
      {...other}
    >
      <Image
        src={product.coverUrl}
        sx={{
          width: 148,
          height: 148,
          flexShrink: 0,
          borderRadius: 1.5,
          bgcolor: 'background.neutral',
        }}
      />

      <Stack spacing={0.5} flexGrow={1}>
        <Typography variant="h4" >
          {product.name}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' ,fontSize:"15px"}}>
          {product.category}
        </Typography>
      </Stack>
    </Stack>
  );
}

Offer.propTypes = {
  product: PropTypes.shape({
    category: PropTypes.string,
    coverUrl: PropTypes.string,
    name: PropTypes.string,
    price: PropTypes.number,
    priceSale: PropTypes.number,
  }),
  sx: PropTypes.object,
};
