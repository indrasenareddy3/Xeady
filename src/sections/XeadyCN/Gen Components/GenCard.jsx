import PropTypes from 'prop-types';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

export default function GenCard({ plan }) {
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


            <Stack direction="row" justifyContent="space-between">
                <div>
                    <Typography variant="h4" component="div" sx={{ color: 'primary.main', mb: 2 }}>
                        {plan.license}
                    </Typography>

                    <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Typography variant="h3" component="span">{`${plan.price}`}</Typography>

                    </Stack>
                </div>

                <SvgColor alt="icon" src={plan.icon} sx={{ width: 64, height: 64,bgcolor:"primary.main" }} />
            </Stack>

            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 3 }}>
                {plan.caption}
            </Typography>

            <Stack spacing={2} sx={{ my: 5 }}>
                {plan.options.map((option) => (
                    <Stack key={option} direction="row" alignItems="center" sx={{ typography: 'body2', fontFamily: "sans-serif", fontSize: "18px" }}>
                        <Iconify icon="carbon:checkmark" sx={{ mr: 2, color: 'primary.main' }} /> {option}
                    </Stack>
                ))}
            </Stack>


        </Card>
    );
}

GenCard.propTypes = {
    plan: PropTypes.shape({
        caption: PropTypes.string,
        icon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
        license: PropTypes.string,
        options: PropTypes.array,
        price: PropTypes.string,
    }),
};
