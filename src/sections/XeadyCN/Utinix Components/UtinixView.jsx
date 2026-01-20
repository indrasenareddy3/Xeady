import { _caseStudies } from 'src/_mock';
import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';

import UtinixHero from './UtinixHero';
import UtinixModules from './UtinixModules';
// import UtinixModules from './UtinixModules';

export default function UtinixView() {
  const teach = [
    {
      id: '1',
      avatarUrl:
        'https://img.freepik.com/premium-photo/3d-tax-form-illustration-filling-tax-form-correctly-incorrectly-completed-tax-form-accounting-tax-payment-taxable-income-financial-management-concept-trendy-modern-vector-3d-style_839035-1807221.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
      name: 'Data Analytics ',
      role: ' It helps in understanding consumer usage patterns, predicting demand, identifying anomalies, and generating reports. It can provide utilities with the insights needed to make data-driven decisions, improve operational efficiency, and optimize resource allocation. ',
    },
    {
      id: '1',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/4368/4368389.png',
      name: 'Consumer Meter Data Vigilance ',
      role: ' It helps detect tampering, fraud, and inaccuracies in meter readings. The vigilance system continuously checks for irregularities in meter data, such as sudden drops or spikes in consumption, which could indicate tampering or faulty meters. By ensuring accurate data collection, this module supports fair billing and reduces revenue losses. ',
    },
    {
      id: '3',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/5266/5266248.png',
      name: 'Revenue Leakages ',
      role: ' It analyzes data to detect areas where revenue is leaking, such as unbilled energy, unauthorized connections, meter bypasses, and billing errors. By pinpointing these issues, utilities can take corrective actions to seal leaks, thereby maximizing revenue collection and minimizing losses. ',
    },
    {
      id: '4',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/7075/7075369.png',
      name: 'Consumer Appliance Consumption Analysis ',
      role: ' It breaks down energy consumption by appliance type, allowing utilities to understand how consumers use electricity. This information can be used to educate consumers about energy efficiency, develop targeted energy-saving programs, and create personalized tariff plans based on usage behaviour. ',
    },
    {
      id: '5',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/7440/7440452.png',
      name: 'GIS-Based Consumer Smart Survey ',
      role: ' It maps consumer locations, infrastructure, and usage patterns spatially. This geographic visualization helps in planning, network optimization, and targeted service delivery. It can also be used for identifying areas prone to outages, theft, or high energy consumption, enabling utilities to prioritize maintenance and upgrades. ',
    },
    {
      id: '6',
      avatarUrl: 'https://cdn-icons-png.flaticon.com/128/3875/3875810.png',
      name: 'Consumer Tariff Misuse Intelligence ',
      role: ' It monitors usage patterns against assigned tariffs to identify discrepancies or violations, such as consumers on lower tariffs consuming unusually high amounts of electricity. By identifying such cases, utilities can take corrective actions, reassign appropriate tariffs, or penalize misuse, thus ensuring fair usage and maximizing revenue. ',
    },
  ];
  return (
    <>
      <Header />
      <UtinixHero />
      <UtinixModules caseStudies={_caseStudies.slice(-6)} />
      <Footer />
    </>
  );
}
