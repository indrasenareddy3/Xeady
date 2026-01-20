import React, { useState, useCallback } from 'react';

import { Tab, Box, Tabs, Grid, Paper, Stack, Container, Typography } from '@mui/material';

import BA1 from 'src/assets/data/Images2/BA1.jpg';
import BA2 from 'src/assets/data/Images2/BA2.jpg';
import BA3 from 'src/assets/data/Images2/BA3.jpg';
import BA4 from 'src/assets/data/Images2/BA4.jpg';
import BA5 from 'src/assets/data/Images2/BA5.jpg';
import BA6 from 'src/assets/data/Images2/BA6.jpg';
import BA7 from 'src/assets/data/Images2/BA7.jpg';
import BA8 from 'src/assets/data/Images2/BA8.jpg';

// Example tabs
const TABS = [
  'DigitalSuite',
  'BankingServices',
  'UtilityPaymentCenter',
  'Insurance',
  'Travel',
  'EssentialServices',
  'PartnerServices',
  'CreditServices',
];

// Content with images
const content = {
  DigitalSuite: {
    img: BA1, // Replace with actual image URL
    heading: 'Digital Suite ',
    paragraph:
      'Payfinix facilitates UPI payments, digital ledger management (Customer Khata), and QR code payments, helping businesses streamline their operations.',
    additionalSections: [
      {
        heading: 'UPI Payments: ',
        content:
          'Payfinix supports seamless UPI payments for fast, secure transactions between customers and merchants.',
      },
      {
        heading: 'Customer Khata:',
        content:
          ' A digital ledger that helps small businesses maintain transaction records and manage customer credit digitally.',
      },
      {
        heading: 'QR Code Payments:',
        content:
          'Merchants can easily accept digital payments by generating a QR code for customers to scan and pay via UPI..',
      },
    ],
  },
  BankingServices: {
    img: BA2,
    heading: 'Banking Services ',
    paragraph:
      'The platform extends banking services via Aadhaar Enabled Payment System (AEPS), Domestic Money Transfer (DMT), and Micro ATMs. These services allow customers to access basic banking operations such as cash withdrawal, balance inquiries, and fund transfers even in remote areas. AEPS uses Aadhaar-linked bank accounts and biometric verification, while DMT enables fast domestic transfers without needing formal bank accounts. Micro ATMs bring banking to local stores, helping areas where traditional ATMs are scarce. ',
    additionalSections: [
      {
        heading: 'Aadhaar Enabled Payment System (AEPS):',
        content:
          'Payfinix uses Aadhaar-linked bank accounts to offer cash withdrawal, balance inquiry, and deposits through biometric authentication, especially benefiting underserved areas.',
      },
      {
        heading: 'Domestic Money Transfer (DMT):',
        content:
          'Facilitates secure money transfers to any bank account across the country through retail outlets, extending banking services to unbanked and underbanked populations.',
      },
      {
        heading: 'Micro ATM:',
        content:
          'Provides retailers with portable ATMs, enabling them to offer banking services like cash withdrawal, balance checking, and deposits in locations where traditional banking is inaccessible.',
      },
    ],
  },
  UtilityPaymentCenter: {
    img: BA3,
    heading: 'Utility Payment Center ',
    paragraph:
      'Payfinix integrates with the Bharat Bill Payment System (BBPS), offering bill payment services for electricity, water, gas, and other utilities. Customers can settle their bills easily at nearby retail stores. Additionally, mobile recharges and DTH services are available, allowing users to top up their prepaid accounts at local shops. ',
    additionalSections: [
      {
        heading: 'Bharat Bill Payment System (BBPS): ',
        content:
          'Payfinix enables bill payments for utilities like electricity, water, gas, and internet through its platform. Customers can settle multiple bills in one place without the hassle of visiting different centers.',
      },
      {
        heading: 'Mobile and DTH Recharges: ',
        content:
          'Facilitates easy top-ups for prepaid mobile and Direct-to-Home (DTH) services across all service providers. ',
      },
    ],
  },
  Insurance: {
    img: BA4,
    heading: 'Insurance ',
    paragraph:
      ' Payfinix offers micro-insurance products aimed at providing financial security to underserved communities. This includes life insurance, health insurance, and general insurance (like vehicle and accident insurance). These products are affordable and provide essential coverage, helping to protect against life events or emergencies such as illness or accidents.',
    additionalSections: [
      {
        heading: 'Life Insurance: ',
        content:
          'Affordable life insurance plans tailored for lower-income individuals, helping them secure financial protection for their families in the event of death or disability. ',
      },
      {
        heading: 'Health Insurance:',
        content:
          'Micro health insurance plans that provide coverage for hospitalization and medical treatments, targeted at underserved communities to ensure access to healthcare.',
      },
      {
        heading: 'General Insurance: ',
        content:
          'Offers various insurance products like vehicle, accident, and property insurance to safeguard against day-to-day risks.',
      },
    ],
  },
  Travel: {
    img: BA5,
    heading: 'Travel Services ',
    paragraph:
      'Through its retailer network, Payfinix enables booking services for trains, flights, buses, and hotels. Retailers act as agents, allowing customers to book travel without needing to go online or visit distant booking offices. Payfinix is an authorized IRCTC partner for train ticketing, making it easier for customers to plan their rail journeys. ',
    additionalSections: [
      {
        heading: 'Rail, Bus, Flight, and Hotel Bookings: ',
        content:
          'Payfinix allows retailers to offer comprehensive travel services, from booking train tickets (IRCTC authorized) to flight and hotel reservations. This simplifies travel for customers without internet access.',
      },
      {
        heading: 'IRCTC Ticketing:',
        content:
          'As an authorized IRCTC partner, Payfinix enables retailers to book train tickets for customers, making railway services more accessible, especially in remote areas.',
      },
    ],
  },
  EssentialServices: {
    img: BA6,
    heading: 'Essential Services ',
    paragraph:
      'The platform offers essential documentation services such as PAN card application and digital eKYC verification, helping customers fulfill government-mandated documentation requirements with ease.',
    additionalSections: [
      {
        heading: 'PAN Card Services:',
        content:
          'Payfinix simplifies the PAN card application process, allowing customers to apply for new PANs or update existing details through local retailers, offering essential tax-related services. ',
      },
      {
        heading: 'eKYC & Verification Services:',
        content:
          'Facilitates digital KYC and verification processes, helping customers complete government-mandated documentation securely and efficiently, including Aadhaar and PAN linkage. ',
      },
    ],
  },
  PartnerServices: {
    img: BA7,
    heading: 'Partner Services ',
    paragraph:
      'Payfinix empowers local retailers with tools to expand their business. They provide various services (banking, insurance, travel) that help retailers earn commissions and improve foot traffic. Training and support ensure that retailers can offer these services effectively and with confidence.',
    additionalSections: [
      {
        heading: 'Retailer Enablement Tools: ',
        content:
          'Payfinix offers its retail partners multiple income streams by providing them with tools to offer financial and non-financial services, including banking, bill payments, insurance, and travel bookings.',
      },
      {
        heading: 'Training & Support: ',
        content:
          ' Retailers receive continuous training and technical support, enabling them to deliver these services efficiently, thereby growing their businesses and boosting profitability.',
      },
    ],
  },
  CreditServices: {
    img: BA8,
    heading: 'Credit Services ',
    paragraph:
      'Payfinix provides micro-loans for retailers to help them manage business operations, invest in inventory, or grow their business. In addition, personal loans are offered to individuals, particularly those who lack access to formal credit systems. These loans are quick to process, require minimal documentation, and cater to the financial needs of the underserved.',
    additionalSections: [
      {
        heading: 'Micro-Loans for Retailers:',
        content:
          'Payfinix provides small, short-term loans to retailers, helping them manage working capital, invest in inventory, or expand their business. These loans have minimal documentation requirements and are easily accessible.',
      },
      {
        heading: 'Personal Loans:',
        content:
          'Facilitates personal loans for individuals, particularly in underserved areas. These loans are aimed at improving access to credit for short-term financial needs or emergencies.',
      },
    ],
  },
};

export default function PayServices() {
  const [tab, setTab] = useState('DigitalSuite');

  const handleChangeTab = useCallback((event, newValue) => {
    setTab(newValue);
  }, []);

  return (
    <Container
      sx={{
        py: { xs: 2, md: 8 },
        display: 'flex',
        flexDirection: 'row',
        height: { xs: 'auto', md: '120vh' }, // Make it responsive
      }}
    >
      <Grid container spacing={4} sx={{ flexGrow: 1 }}>
        {/* Left Side Menu */}
        <Grid item xs={12} md={3}>
          <Tabs
            orientation={window.innerWidth < 960 ? 'horizontal' : 'vertical'}
            value={tab}
            onChange={handleChangeTab}
            aria-label="Platform tabs"
            variant="scrollable"
            scrollButtons={false} // Set this to false to remove the up and down arrows
            sx={{
              height: { md: '80%', xs: 'auto' },
              bgcolor: 'grey.200',
              width: { xs: '100%', md: 'auto' },
            }}
          >
            {TABS.map((category) => (
              <Tab
                key={category}
                value={category}
                label={category.replace(/([A-Z])/g, ' $1').trim()} // Adds a space before each capital letter
                sx={(theme) => ({
                  fontSize: { xs: '1rem', md: '1.3rem' },
                  padding: '22px 16px',
                  justifyContent: 'left',
                  width: { xs: 'auto', md: '190%' },
                  backgroundColor: tab === category ? 'white' : 'transparent',
                  color:
                    tab === category ? theme.palette.text.primary : theme.palette.text.secondary,
                  borderRadius: '4px',
                  fontWeight: tab === category ? 'bold' : 'normal',
                  '&:hover': {
                    backgroundColor: tab === category ? 'white' : theme.palette.grey[300],
                  },
                })}
              />
            ))}
          </Tabs>
        </Grid>

        {/* Content Area */}
        <Grid item xs={12} md={9}>
          <Paper
            sx={{
              padding: { xs: 3, md: 6 },
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="flex-start">
              {/* Image Section */}
              <Box
                component="img"
                sx={{
                  width: { xs: '100%', md: '250px' }, // Adjust size for responsiveness
                  height: 'auto',
                  borderRadius: '8px',
                }}
                alt={content[tab].heading}
                src={content[tab].img}
              />

              {/* Right Content */}
              <Stack spacing={2}>
                <Typography
                  variant="h3"
                  sx={{ fontWeight: 'bold', fontSize: { xs: '1.5rem', md: '2rem' } }}
                >
                  {content[tab].heading}
                </Typography>
                <Typography sx={{ fontSize: { xs: '16px', md: '18px' } }}>
                  {content[tab].paragraph}
                </Typography>

                {/* Map additional sections below paragraph */}
                {content[tab].additionalSections.map((section, index) => (
                  <div key={index}>
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 'bold', fontSize: { xs: '1.2rem', md: '1.5rem' } }}
                    >
                      {section.heading}
                    </Typography>
                    <Typography sx={{ fontSize: { xs: '14px', md: '16px' } }}>
                      {section.content}
                    </Typography>
                  </div>
                ))}
              </Stack>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
