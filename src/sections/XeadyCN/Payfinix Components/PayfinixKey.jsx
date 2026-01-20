import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import POS from 'src/assets/logo/POS.jpg';
import Bank from 'src/assets/logo/BankAp.jpg';
import Penny from 'src/assets/logo/Penny.png';
import Wallet from 'src/assets/logo/Wallet.jpg';
import Gateway from 'src/assets/logo/Gateway.jpg';
import Payouts from 'src/assets/logo/Payouts.jpg';

import Iconify from 'src/components/iconify';

import Offer from '../Sujana Components/Offer';

// ----------------------------------------------------------------------

export default function PayfinixKey() {
  const products = [
    {
      id: 1,
      coverUrl: Wallet,
      name: 'Smart Wallet Integration  ',
      category:
        'Payfinix’s Smart Wallet solution is an advanced digital wallet that seamlessly integrates with various finance-based software systems. It enables efficient and secure payment collection, facilitating smoother financial operations for businesses. The wallet comes as a mobile app that allows collection agents to onboard themselves through a streamlined KYC (Know Your Customer) process. Once onboarded, a virtual account is created for each agent, through which all digital payments are routed to the main account of the organization. This integration ensures a robust reconciliation trail, providing businesses with a transparent and accurate financial tracking mechanism.  ',
    },
    {
      id: 2,
      coverUrl: Gateway,
      name: 'Payment Gateway ',
      category:
        'Our Payment Gateway solution is designed to empower businesses with the ability to handle multiple types of transactions, including online payments, credit and debit card transactions, and other digital payment methods. This gateway stands out due to its robust security features, fast processing speeds, and high reliability. Whether a business needs to handle high transaction volumes or secure sensitive financial data, Payfinix’s payment gateway ensures a smooth and hassle-free experience.  ',
    },
    {
      id: 3,
      coverUrl: Payouts,
      name: 'Kiosk for Consumer Collection and Payout ',
      category:
        'Payfinix provides kiosk solutions for consumer collection and payout, making financial transactions convenient and accessible. These kiosks can be strategically deployed in various locations, enabling consumers to easily pay bills, withdraw cash, or deposit funds. The kiosks feature a user-friendly interface, ensuring that even those with minimal technical skills can use them comfortably. This solution is ideal for utility companies, telecom service providers, and other organizations looking to offer a convenient payment option to their customers.  ',
    },
    {
      id: 4,
      coverUrl: Bank,
      name: 'Comprehensive Bank API Middleware',
      category:
        'Our Comprehensive Bank API Middleware is a powerful tool that bridges financial systems with banking networks. Featuring a suite of bank APIs, this middleware facilitates the seamless processing of payments directly through banks. It enables businesses to integrate their financial systems with multiple banking networks, ensuring smooth communication and transaction processing. This solution is perfect for companies looking to streamline their banking operations and improve the efficiency of their payment processes. ',
    },
    {
      id: 5,
      coverUrl: POS,
      name: ' POS Machine Services for Retailers ',
      category:
        'Payfinix offers Point of Sale (POS) machine services tailored specifically for retailers. Our POS machines are equipped to handle various transaction types, making the checkout process fast and efficient. In addition to processing payments, our POS machines offer additional features such as inventory management, sales reporting, and customer management, providing retailers with comprehensive tools to enhance their business operations.  ',
    },
    {
      id: 6,
      coverUrl: Penny,
      name: 'Penny Drop for KYC',
      category:
        'To enhance the accuracy of customer information and the reliability of financial transactions, Payfinix employs penny drop technology as part of its KYC processes. This method involves depositing a small amount, typically a penny, into a customer’s bank account to verify the account details. It is a simple yet effective way to validate customer information, reducing the risk of errors and fraud.  ',
    },
  ];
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
        Our Key Solutions
      </Typography>

      <Grid container spacing={3}>
        <Grid xs={12} md={12}>
          <Box
            gap={3}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
            }}
          >
            {products.map((product) => (
              <Offer key={product.id} product={product} />
            ))}
          </Box>
        </Grid>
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

      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        {name}
      </Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {description}
      </Typography>

      <Button
        component={RouterLink}
        href={path}
        color="inherit"
        endIcon={<Iconify icon="carbon:chevron-right" />}
        sx={{ mt: 5 }}
      >
        More Details
      </Button>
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
