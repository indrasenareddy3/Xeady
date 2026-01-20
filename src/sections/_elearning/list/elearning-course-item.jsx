import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import Image from 'src/components/image';

const courses = [
  {
    slug: 'Data Analytics',
    coverUrl:
      'https://img.freepik.com/premium-photo/cloudbased-platform-providing-financial-analytics-as-service-faaas_1314467-64287.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    bestSeller: true,
    description:
      'This module is the backbone of the Utinix platform, utilizing advanced analytics to process and interpret vast amounts of data collected from various sources. ',
    functionality:
      'It helps in understanding consumer usage patterns, predicting demand, identifying anomalies, and generating reports. It can provide utilities with the insights needed to make data-driven decisions, improve operational efficiency, and optimize resource allocation. ',
  },
  {
    slug: 'Consumer Meter Data Vigilance',
    coverUrl:
      'https://img.freepik.com/free-vector/benchmark-testing-abstract-concept-illustration_335657-3853.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    bestSeller: false,
    description:
      'This module focuses on monitoring and ensuring the integrity of meter data collected from consumers. ',
    functionality:
      ' It helps detect tampering, fraud, and inaccuracies in meter readings. The vigilance system continuously checks for irregularities in meter data, such as sudden drops or spikes in consumption, which could indicate tampering or faulty meters. By ensuring accurate data collection, this module supports fair billing and reduces revenue losses. ',
  },
  {
    slug: 'Revenue Leakages',
    coverUrl:
      'https://img.freepik.com/free-vector/flat-design-bankruptcy-concept_23-2148493477.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    bestSeller: false,
    description:
      'Aimed at identifying and addressing sources of revenue loss for utilities, this module is critical for maintaining financial health. ',
    functionality:
      ' It analyzes data to detect areas where revenue is leaking, such as unbilled energy, unauthorized connections, meter bypasses, and billing errors. By pinpointing these issues, utilities can take corrective actions to seal leaks, thereby maximizing revenue collection and minimizing losses. ',
  },
  {
    slug: 'Consumer Appliance Consumption Analysis',
    coverUrl:
      'https://img.freepik.com/free-vector/hand-drawn-gathering-data-business_23-2149164010.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    bestSeller: false,
    description:
      'This module provides detailed insights into the consumption patterns of various appliances used by consumers. ',
    functionality:
      ' It breaks down energy consumption by appliance type, allowing utilities to understand how consumers use electricity. This information can be used to educate consumers about energy efficiency, develop targeted energy-saving programs, and create personalized tariff plans based on usage behaviour. ',
  },
  {
    slug: 'GIS-Based Consumer Smart Survey',
    coverUrl:
      'https://img.freepik.com/premium-photo/3d-mobile-phone-with-checklist-smartphone-screen-with-checkmarks-list-with-completed-tasks-note-with-survey-done-test-icon-clipping-path-3d-render-illustration_696265-488.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    bestSeller: true,
    description:
      'Utilizing Geographic Information Systems (GIS), this module conducts smart surveys to gather data on consumers and their geographical distribution. ',
    functionality:
      ' It maps consumer locations, infrastructure, and usage patterns spatially. This geographic visualization helps in planning, network optimization, and targeted service delivery. It can also be used for identifying areas prone to outages, theft, or high energy consumption, enabling utilities to prioritize maintenance and upgrades.',
  },
  {
    slug: 'Consumer Tariff Misuse Intelligence',
    coverUrl:
      'https://img.freepik.com/premium-photo/3d-tax-form-illustration-filling-tax-form-correctly-incorrectly-completed-tax-form-accounting-tax-payment-taxable-income-financial-management-concept-trendy-modern-vector-3d-style_839035-1807221.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    bestSeller: false,
    description: 'This module is designed to detect and prevent misuse of consumer tariffs. ',
    functionality:
      'It monitors usage patterns against assigned tariffs to identify discrepancies or violations, such as consumers on lower tariffs consuming unusually high amounts of electricity. By identifying such cases, utilities can take corrective actions, reassign appropriate tariffs, or penalize misuse, thus ensuring fair usage and maximizing revenue. ',
  },
];

export default function ElearningCourseItem() {
  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      <Grid container spacing={3}>
        {courses.map((course, index) => (
          <Grid item xs={12} sm={6} md={6} key={index}>
            <Card
              sx={{
                display: 'flex',
                position: 'relative',
                width: '100%', // Makes the card take up full width of the grid item
                height: 'auto',
                minHeight: 220, // Increase card height for better alignment
                '&:hover': {
                  boxShadow: (theme) => theme.customShadows.z24,
                },
              }}
            >
              <Box sx={{ width: 300, flexShrink: 0 }}>
                <Image
                  alt={course.slug}
                  src={course.coverUrl}
                  sx={{
                   
                    objectFit: 'cover',
                  }}
                />
              </Box>

              <Stack spacing={2} sx={{ p: 3, flexGrow: 1 }}>
                <Link href="#" color="inherit" variant="h6">
                  <Typography variant="h3">{course.slug}</Typography>
                </Link>

                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 'bold',
                  }}
                >
                  Functionality:
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    fontSize: '17px',
                  }}
                >
                  {course.functionality}
                </Typography>
              </Stack>
              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  borderStyle: 'dashed',
                }}
              />
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
