import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function PriceCard({ plan }) {
  return (
    <Card
      sx={{
        p: 5,
        pt: 8,
      }}
    >
      <Stack direction="row" justifyContent="space-between">
        <div>
          <Typography variant="h3" component="div" sx={{ color: 'primary.main', mb: 2 }}>
            {plan.license}
          </Typography>

          {/* <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Typography variant="h3" component="span">{`$${plan.price}`}</Typography>
                        <Typography variant="h5" component="span" sx={{ color: 'text.disabled' }}>
                            /mo
                        </Typography>
                    </Stack> */}
        </div>

        <Image alt="icon" src={plan.icon} sx={{ width: 64, height: 64 }} />
      </Stack>

      <Typography
        variant="body2"
        sx={{
          color: 'text.secondary',
          mt: 3,
          fontSize: '18px',
          fontFamily: 'sans-serif',
          textAlign: 'center',
        }}
      >
        {plan.caption}
      </Typography>

      <Stack spacing={2} sx={{ my: 5 }}>
        {plan.options.map((option) => (
          <Stack key={option} direction="row" alignItems="center" sx={{ typography: 'body2' }}>
            <Iconify icon="carbon:checkmark" sx={{ mr: 2, color: 'primary.main' }} /> {option}
          </Stack>
        ))}
      </Stack>

      <Button fullWidth size="large" variant="outlined" color="primary" sx={{ marginTop: '3rem' }}>
        Choose Package
      </Button>
    </Card>
  );
}

PriceCard.propTypes = {
  plan: PropTypes.shape({
    caption: PropTypes.string,
    icon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
    license: PropTypes.string,
    options: PropTypes.array,
    price: PropTypes.string,
  }),
};
