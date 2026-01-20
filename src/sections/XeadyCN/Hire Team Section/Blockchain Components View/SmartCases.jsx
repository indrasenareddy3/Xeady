import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------


const SERVICES = [
    {
        name: 'Banking and Fintech',
        icon: 'https://cdn-icons-png.flaticon.com/128/3635/3635987.png',
        content: 'Smart contracts for loans, trading, payments can automate processes and improve security in financial services.',

    },
    {
        name: 'Logistics and Supply Chain',
        icon: 'https://cdn-icons-png.flaticon.com/128/16779/16779376.png',
        content: 'Automate tracking, cut down on fraud, and guarantee on-time delivery to increase supply chain transparency and traceability.',

    },
    {
        name: 'eCommerce',
        icon: 'https://cdn-icons-png.flaticon.com/128/3176/3176260.png',
        content: 'Increased automated payment systems and open dispute resolution can all help to improve trust in online transactions.',

    },
    {
        name: 'Healthcare',
        icon: 'https://cdn-icons-png.flaticon.com/128/6512/6512351.png',
        content: 'Improve the overall efficiency of healthcare by securely managing patient data, automating insurance claims, and guaranteeing regulatory compliance.',

    },
    {
        name: 'Insurance',
        icon: 'https://cdn-icons-png.flaticon.com/128/1518/1518636.png',
        content: 'Smart contracts that ensure prompt and correct settlements can streamline claims processing, automate insurance management, and lower fraud.',

    },
    {
        name: 'Government',
        icon: 'https://cdn-icons-png.flaticon.com/128/6715/6715888.png',
        content: 'Automate tasks like voting, land registrations, and public records administration to improve public services, increase transparency, and decrease corruption.',

    },
    {
        name: 'Real Estate',
        icon: 'https://cdn-icons-png.flaticon.com/128/3606/3606521.png',
        content: 'Automated contracts for leasing, buying, and selling real estate can streamline transactions, guarantee transparency, and cut down on paperwork.',

    },
    {
        name: 'Mortgages',
        icon: 'https://cdn-icons-png.flaticon.com/128/243/243224.png',
        content: 'Streamline the mortgage application process for both lenders and borrowers by automating record-keeping, payments, and approvals.',

    },
    {
        name: 'Digital Identity',
        icon: 'https://cdn-icons-png.flaticon.com/128/12212/12212209.png',
        content: 'Provide organizations and individuals with tamper-proof, secure digital IDs to facilitate reliable and effective identity verification procedures.',

    },




];

// ----------------------------------------------------------------------

export default function SmartCases() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
            }}
        >
            <Stack sx={{ textAlign: "center", marginBottom: "3rem", marginTop: "-5rem" }} spacing={2}>
                <Typography variant='h2'>
                    Smart Contract Use Cases We Can Deliver
                </Typography>
                <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                    Explore Innovative Smart Contract Solutions We Deliver                </Typography>
            </Stack>

            <Box
                sx={{
                    gap: 4,
                    display: 'grid',
                    alignItems: 'center',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
                    },
                }}
            >
                {SERVICES.map((service, index) => (
                    <ServiceItem key={service.name} service={service} index={index} />
                ))}
            </Box>
        </Container>
    );
}

// ----------------------------------------------------------------------

function ServiceItem({ service, index }) {
    const { name, icon, content } = service;

    return (
        <Card
            sx={{
                px: 4,
                py: 5,
                textAlign: 'center',

            }}
        >
            <SvgColor
                src={icon}
                sx={{
                    width: 58,
                    height: 58,
                    mx: 'auto',
                    bgcolor: "primary.main"
                }}
            />

            <Stack spacing={1} sx={{ my: 5 }}>
                <TextMaxLine variant="h4">{name}</TextMaxLine>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: "19px", fontFamily: "sans-serif" }}>
                    {content}
                </Typography>
            </Stack>


        </Card>
    );
}

ServiceItem.propTypes = {
    index: PropTypes.number,
    service: PropTypes.shape({
        name: PropTypes.string,
        path: PropTypes.string,
        content: PropTypes.string,
        icon: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
    }),
};
