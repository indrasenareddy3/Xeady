import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function NetPricecard({ plan }) {
    const basicLicense = plan.license === 'Basic';

    const starterLicense = plan.license === 'Starter';

    const premiumLicense = plan.license === 'Premium';

    return (
        <Card
            sx={{
                p: 5,
                pt: 8,

            }}
        >
            {starterLicense && (
                <Label color="info" sx={{ position: 'absolute', top: 24, left: 32 }}>
                    POPULAR
                </Label>
            )}

            <Stack direction="row" justifyContent="space-between">
                <div>
                    <Typography variant="h4" component="div" sx={{ color: 'primary.main', mb: 2 ,textAlign:"center"}}>
                        {plan.license}
                    </Typography>

                    {/* <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Typography variant="h3" component="span">{`$${plan.price}`}</Typography>
                        <Typography variant="h5" component="span" sx={{ color: 'text.disabled' }}>
                            /mo
                        </Typography>
                    </Stack> */}
                </div>

              
            </Stack>

            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 3, fontSize: "18px", fontFamily: "sans-serif", textAlign: "center" }}>
                {plan.caption}
            </Typography>

            <Stack spacing={2} sx={{ my: 5 }}>
                {plan.options.map((option) => (
                    <Stack key={option} direction="row" alignItems="center" sx={{ typography: 'body2' }}>
                        <Iconify icon="carbon:checkmark" sx={{ mr: 2, color: 'primary.main' }} /> {option}
                    </Stack>
                ))}
            </Stack>

            {/* <Button
                fullWidth
                size="large"
                color={(premiumLicense && 'primary') || 'inherit'}
                variant={(basicLicense && 'outlined') || 'contained'}
                sx={{ marginTop: "3rem" }}
            >
                Choose Package
            </Button> */}
        </Card>
    );
}

NetPricecard.propTypes = {
    plan: PropTypes.shape({
        caption: PropTypes.string,
        icon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
        license: PropTypes.string,
        options: PropTypes.array,
        price: PropTypes.string,
    }),
};
