import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { alpha } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import OFC from 'src/assets/logo/OFC.jpg';
import ITS from 'src/assets/logo/ITS.jpg';
import Call from 'src/assets/logo/Call.jpg';
import Cash from 'src/assets/logo/Cash.jpg';
import Bill from 'src/assets/logo/Bill.jpg';
import Hard from 'src/assets/logo/Hard.jpg';
import INFA from 'src/assets/logo/INFA.jpg';
import CashC from 'src/assets/logo/CashC.jpg';
import Hiring from 'src/assets/logo/Hiring.jpg';

import Iconify from 'src/components/iconify';

import Offer from './Offer';
// ----------------------------------------------------------------------

export default function SujanaOfferings() {
  const products = [
    {
      id: 1,
      coverUrl: Bill,
      name: 'Spot Billing and Collection ',
      category:
        'It offers efficient on-site billing and payment collection services. This solution is particularly useful for utility companies and other service providers who need to manage billing and payments in real time, directly at the point of service. The services ensure accuracy, reduce billing cycle times, and improve cash flow management. ',
    },
    {
      id: 2,
      coverUrl:
        'https://img.freepik.com/premium-vector/man-sits-desk-with-laptop-other-icons_1134986-7290.jpg?w=740',
      name: 'Staffing Solutions ',
      category:
        'Sujana provides both skilled and unskilled IT resources to meet a variety of needs. Whether clients require managerial expertise to lead projects or operational staff to handle day-to-day tasks, we have a talent pool that can be tailored to fit every specific requirement. This flexibility ensures that projects are staffed with the right people, enhancing productivity and project outcomes. ',
    },
    {
      id: 3,
      coverUrl: INFA,
      name: 'IT Infrastructure ',
      category:
        'complete IT infrastructure solutions, including the setup of hardware and networking systems. Sujana ensures that clients have the necessary technology and infrastructure to support their operational needs, promoting efficient and secure IT operations. Our expertise covers everything from initial setup to ongoing maintenance. ',
    },
    {
      id: 4,
      coverUrl: OFC,
      name: 'Office Setup ',
      category:
        'Sujana offers end-to-end IT office setup services, customizing solutions to align with business operations. This includes everything from space planning and design to installing the necessary technology and infrastructure. Our aim is to create an office environment that supports productivity and collaboration. ',
    },
    {
      id: 5,
      coverUrl: Cash,
      name: 'Cash Handling ',
      category:
        'Through Sujana we provide secure and efficient cash handling services for payment collection activities. Our solutions are designed to minimize risks associated with cash transactions, ensuring that cash is managed safely and accurately. This service is critical for businesses that handle large volumes of cash transactions. ',
    },
    {
      id: 6,
      coverUrl: Call,
      name: 'Customer Care Centers ',
      category:
        'Sujana operates customer care centers focused on providing exceptional service to client customers. These centers are operations-centric, meaning they are designed to handle a high volume of customer interactions efficiently, providing quick and effective resolutions to customer inquiries and issues. ',
    },
    {
      id: 7,
      coverUrl: ITS,
      name: 'Management Information Systems ',
      category:
        'We provide dedicated MIS teams to manage reporting and data analysis for clients. These teams help in gathering, processing, and interpreting data, which is crucial for decision-making processes. Our MIS services ensure that clients have accurate and timely information to support their business strategies. ',
    },
    {
      id: 8,
      coverUrl: Hard,
      name: 'Hardware Maintenance and Support ',
      category:
        'Sujana offers ongoing support and maintenance for all hardware to ensure optimal performance. This includes preventive maintenance, troubleshooting, and repairs, ensuring that client IT systems are always up and running. Our support services help to minimize downtime and enhance the lifespan of IT assets. ',
    },
    {
      id: 9,
      coverUrl: Hiring,
      name: 'Manpower Hiring solutions ',
      category:
        'Sujana provides tailored manpower hiring solutions, enabling businesses to scale their workforce efficiently across various industries. We offer access to skilled professionals, ensuring clients adapt to changing demands with quality hires, supporting business growth by delivering the right talent at the right time. ',
    },
    {
      id: 10,
      coverUrl: CashC,
      name: 'Cash Collection Vans ',
      category:
        'Our cash collection vans travel to rural areas, providing crucial access to cash withdrawal and distribution services. These mobile units bridge the gap between rural communities and financial services, ensuring that even the most remote areas can manage cash transactions effectively, supporting local economies. ',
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
        Offerings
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
