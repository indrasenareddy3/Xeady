import PropTypes from 'prop-types';
import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Portal from '@mui/material/Portal';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import { useTheme } from '@mui/material/styles';
import ListSubheader from '@mui/material/ListSubheader';
import { Card, alpha, Typography, CardContent, CardActionArea } from '@mui/material';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';
import { useActiveLink } from 'src/routes/hooks/use-active-link';

import { useBoolean } from 'src/hooks/use-boolean';

import { bgGradient } from 'src/theme/css';
import SD from 'src/assets/data/Images2/SD.webp';
import DE from 'src/assets/data/Images2/DE.webp';
import PE from 'src/assets/data/Images2/PE.webp';
import WD from 'src/assets/data/Images2/WD.webp';
import UIU from 'src/assets/data/Images2/UIU.webp';
import AIM from 'src/assets/data/Images2/AIM.webp';
import Mob from 'src/assets/data/Images2/Mob.webp';
import Gen from 'src/assets/data/Images2/GenAI.webp';
import devo from 'src/assets/data/Images2/devo.webp';
import Dedt from 'src/assets/data/Images2/DedT.webp';
import Prog from 'src/assets/data/Images2/Prog.webp';
import Tech from 'src/assets/data/Images2/Tech.webp';
import Qu from 'src/assets/data/Images2/Quality.webp';
import Ecomm from 'src/assets/data/Images2/Ecomm.webp';
import Ecom1 from 'src/assets/data/Images2/Ecom1.webp';
import CruxA from 'src/assets/data/Images2/CruxA.webp';
import DataS from 'src/assets/data/Images2/DataS.webp';
import Tru from 'src/assets/data/Images2/TruMeter.webp';
import tester from 'src/assets/data/Images2/Tester.webp';
import Cloud1 from 'src/assets/data/Images2/Cloud1.webp';
import Cloud from 'src/assets/data/Images2/CloudEng.webp';
import Backend from 'src/assets/data/Images2/Backend.webp';
import Company from 'src/assets/data/Images2/Company.webp';
import Frontend from 'src/assets/data/Images2/Frontend.webp';

import Label from 'src/components/label';
import Image from 'src/components/image';
import SvgColor from 'src/components/svg-color';

import NavItem from './nav-item';
// Define sections and items for the Products and Services sections
const productsSections = {
  MDM: {
    title: 'Crux',
    description:
      'Crux UEM enhances productivity, control, and management of field devices for surveys, consumer indexing, and billing.',
    path: '/CruxUEM',
    imgUrl: CruxA,
  },
  Application: {
    title: 'TrueRead',
    description:
      'TrueRead performs OCR-based billing, integrates with billing software, and offers a feature-rich analytics backend.',
    path: '/Truread',
    imgUrl: Tru,
  },
  // Software: {
  //   title: 'Payfinix',
  //   description:
  //     'TrueRead performs OCR-based billing, integrates with billing software, and offers a feature-rich analytics backend.',
  //   path: '',
  // },
  Solution: {
    title: 'AI/ML Solutions',
    description:
      'TrueRead performs OCR-based billing, integrates with billing software, and offers a feature-rich analytics backend.',
    path: '/AISolutions',
    imgUrl: AIM,
  },
  // ... Add similar objects for other sections
};

const servicesSections = {
  GenAI: {
    title: 'GenAI',
    description: 'AI-Driven Solutions for a Smarter World',
    path: '',
    imgUrl: Gen,
    threeColumnContent: [
      {
        title: 'AI/ML',
        description: 'Detailed description',
        icon: 'https://cdn-icons-png.flaticon.com/128/9240/9240330.png',
        para: 'Intelligent Machine Solutions',
        path: '/AI&ML',
      },
      {
        title: 'Generative AI',
        description: 'Detailed description ',
        icon: 'https://cdn-icons-png.flaticon.com/128/10644/10644631.png',
        para: 'Creative AI Innovations',
        path: '/GenerativeAI',
      },
    ],
  },
  CloudEngineering: {
    title: 'Cloud Engineering',
    description: 'Future-Ready Cloud Engineering Solutions',
    path: '',
    imgUrl: Cloud,
    threeColumnContent: [
      {
        title: 'Cloud engineering',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/6800/6800631.png',
        para: 'Reliable Cloud Solutions',
        path: '/CloudEngineering',
      },
    ],
  },
  SoftwareDevelopment: {
    title: ' Software Development',
    description: 'Building Software That Drives Success',
    path: '',
    imgUrl: SD,
    threeColumnContent: [
      {
        title: 'Software Development',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/12371/12371842.png',
        para: 'Custom Software Excellence',
        path: '/CustomSoftwareDevelopment',
      },
      {
        title: 'Digital Transformation',
        description: 'Detailed description of support feature 3.',
        icon: 'https://cdn-icons-png.flaticon.com/128/10439/10439407.png',
        para: 'Revolutionize Your Business',
        path: '/DigitalTransformation',
      },
      {
        title: 'API Development',
        description: 'Detailed description of support feature 3.',
        icon: 'https://cdn-icons-png.flaticon.com/128/12936/12936282.png',
        para: 'Streamline Your Integration',
        path: '/APIDevelopment',
      },
      {
        title: 'Software Modernization',
        description: 'Detailed description of support feature 3.',
        icon: 'https://cdn-icons-png.flaticon.com/128/4368/4368389.png',
        para: 'Upgrade Outdated Systems',
        path: '/LegacySoftwareModernization',
      },
      {
        title: 'MVP Development',
        description: 'Detailed description of support feature 3.',
        icon: 'https://cdn-icons-png.flaticon.com/128/555/555038.png',
        para: 'Validate Product Ideas',
        path: '/MVPDevelopment',
      },
      // {
      //   title: 'Enterprise Mobility',
      //   description: 'Detailed description of support feature 3.',
      //   icon: 'https://cdn-icons-png.flaticon.com/128/4529/4529217.png',
      //   para: 'Enhance Mobile Productivity',
      //   path: '',
      // },
      {
        title: 'Mobile App Development',
        description: 'Detailed description of support feature 2.',
        icon: 'https://cdn-icons-png.flaticon.com/128/7075/7075373.png',
        para: 'Build Mobile Solutions',
        path: '/MobileAppDevelopment',
      },
    ],
  },
  DataEngineeringandAnalytics: {
    title: 'Data Engineering & Analytics',
    description: 'Data-Driven Strategies for Growth',
    path: '',
    imgUrl: DE,
    threeColumnContent: [
      {
        title: 'Data Engineering',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/12663/12663367.png',
        para: 'Engineer Data Solutions',
        path: '/DataEngineering',
      },
      {
        title: 'Data Analytics',
        description: 'Detailed description of support feature 2.',
        icon: 'https://cdn-icons-png.flaticon.com/128/809/809497.png',
        para: 'Insightful Data Analysis',
        path: '/DataAnalytics',
      },
    ],
  },
  ProductEngineering: {
    title: 'Product Engineering',
    description: 'Engineering Products for Future Success',
    path: '',
    imgUrl: PE,
    threeColumnContent: [
      {
        title: 'Product Engineering',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1311/1311171.png',
        para: 'Innovative Product Solutions',
        path: '/ProductEngineering',
      },
    ],
  },
  WebDevelopment: {
    title: 'Web Development',
    description: 'Transforming Ideas into Interactive Websites',
    path: '',
    imgUrl: WD,
    threeColumnContent: [
      {
        title: 'Web Development',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1927/1927656.png',
        para: 'Dynamic Web Solutions',
        path: '/WebApplicationDevelopment',
      },
    ],
  },
  UIDesign: {
    title: ' UI Design',
    description: 'Innovative Design for Optimal User Interaction',
    path: '',
    imgUrl: UIU,
    threeColumnContent: [
      {
        title: 'UI/UX Design',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/7859/7859071.png',
        para: 'Engaging Visual Experiences',
        path: '/UIDesign',
      },
      {
        title: 'Design Studio',
        description: 'Detailed description of support feature 2.',
        icon: 'https://cdn-icons-png.flaticon.com/128/3940/3940136.png',
        para: 'Creative Design Solutions',
        path: '/DesignStudio',
      },
    ],
  },
  QAandTesting: {
    title: 'QA and Testing',
    description: 'Comprehensive QA for Reliable Results',
    path: '',
    imgUrl: tester,
    threeColumnContent: [
      {
        title: 'QA and Testing',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2562/2562004.png',
        para: 'Reliable Quality Assurance',
        path: '/Testing&QA',
      },
    ],
  },
  DevOps: {
    title: 'DevOps',
    description: 'Empowering Teams with DevOps Excellence',
    path: '',
    imgUrl: devo,
    threeColumnContent: [
      {
        title: 'DevOps',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/5680/5680565.png',
        para: 'Streamline DevOps Solutions',
        path: '/DevOpsConsulting',
      },
    ],
  },
  eCommerce: {
    title: 'e-Commerce',
    description: 'Empowering Your Online Store',
    path: '',
    imgUrl: Ecomm,
    threeColumnContent: [
      {
        title: 'eCommerce ',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/962/962843.png',
        para: 'Boost Online Sales',
        path: '/EcommerceApplicationDevelopment',
      },
    ],
  },
  OthersTech: {
    title: ' Others Tech',
    description: '24/7 support to ensure your systems are running smoothly',
    path: '',
    imgUrl: Tech,
    threeColumnContent: [
      {
        title: 'Service Now ',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/950/950299.png',
        para: 'Streamline IT Services',
        path: '/ServiceNowDevelopment',
      },
      {
        title: 'AR/VR',
        description: 'Detailed description of support feature 2.',
        icon: 'https://cdn-icons-png.flaticon.com/128/15224/15224905.png',
        para: 'Immersive Digital Experiences',
        path: '/AR',
      },
      {
        title: 'IOT',
        description: 'Detailed description of support feature 3.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1185/1185915.png',
        para: 'Smart Connected Solutions',
        path: '/IOT',
      },
    ],
  },
  DedicatedDevelopmentTeams: {
    title: 'Dedicated Teams',
    description: '24/7 support to ensure your systems are running smoothly.',
    path: '',
    imgUrl: Dedt,
    threeColumnContent: [
      {
        title: 'Dedicated Teams',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/6234/6234914.png',
        para: 'Skilled Development Partners',
        path: '/DedicatedDevelopmentTeams',
      },
    ],
  },
  // ... Add similar objects for other sections
};
const AboutSections = {
  Company: {
    title: '   Company',
    description: 'Innovating Your Future with Technology',
    path: '',
    imgUrl: Company,
    threeColumnContent: [
      {
        title: 'About Us',
        description: 'Detailed description',
        icon: 'https://cdn-icons-png.flaticon.com/128/681/681443.png',
        para: 'Discover Our Story',
        path: '/AboutUS',
      },
      // {
      //   title: 'Blog',
      //   description: 'Detailed description ',
      //   icon: 'https://cdn-icons-png.flaticon.com/128/2907/2907904.png',
      //   para: 'Insights and Updates',
      //   path: '/Blog',
      // },
      {
        title: 'Engagement Models',
        description: 'Detailed description ',
        icon: 'https://cdn-icons-png.flaticon.com/128/10162/10162805.png',
        para: 'Flexible Engagement Options',
        path: '/EngagementModels',
      },
      {
        title: 'Careers',
        description: 'Detailed description ',
        icon: 'https://cdn-icons-png.flaticon.com/128/8982/8982004.png',
        para: 'Join Our Team',
        path: '/Careers',
      },
    ],
  },
  WhyUS: {
    title: ' WhyUS',
    description: 'Proven Expertise and Reliability',
    path: '',
    imgUrl:
      'https://img.freepik.com/premium-photo/q-discussion-faq-support-question-answer-help-service-business-concept_505353-278.jpg?uid=P136939786&ga=GA1.1.1357646092.1722923315&semt=ais_hybrid',
    threeColumnContent: [
      {
        title: 'Why Us',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2984/2984971.png',
        para: 'Reasons to Choose',
        path: '/WhyUS',
      },
      {
        title: 'Work With Top 1%',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/11890/11890022.png',
        para: 'Top 1% Talent',
        path: '/WorkWithTop',
      },
      {
        title: 'Free Trial',
        description: 'Detailed description of support feature 1.',
        icon: 'https://cdn-icons-png.flaticon.com/128/5627/5627082.png',
        para: 'Experience It Free',
        path: '/FreeTrial',
      },
      // {
      //   title: 'How We Work',
      //   description: 'Detailed description of support feature 1.',
      //   icon: 'https://cdn-icons-png.flaticon.com/128/11813/11813294.png',
      //   para: 'Our Work Process',
      //   path: '/HowWeWork',
      // },
    ],
  },

  // ... Add similar objects for other sections
};
const StaffingSections = {
  Languages: {
    title: 'Languages',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl: Prog,
    threeColumnContent: [
      {
        title: 'Python ',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1822/1822921.png',
        para: 'Expert Python Talent',
        path: '/HirePythonDevelopers',
      },
      {
        title: 'PHP Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/15452/15452387.png',
        para: 'Skilled PHP Experts',
        path: '/HirePHPDevelopers',
      },
    ],
  },
  FrontEndTechnologies: {
    title: 'Front-End Technologies',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl: Frontend,
    threeColumnContent: [
      {
        title: 'MEAN Stack Developers',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/139/139910.png',
        para: 'Pro MEAN Developers',
        path: '/HireMEANStackDevelopers',
      },
      {
        title: ' MERN Stack Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2237/2237908.png',
        para: 'Top MERN Experts',
        path: '/HireMERNStackDevelopers',
      },
      {
        title: ' Hire Angular Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/16511/16511234.png',
        para: 'Angular Mastery Delivered',
        path: '/HireAngularDevelopers',
      },
      {
        title: ' Hire React.js Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/10832/10832132.png',
        para: 'React.js Pros Available',
        path: '/HireReactDevelopers',
      },
      {
        title: ' Hire Vue.js Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/16511/16511176.png',
        para: 'Vue.js Talent Ready',
        path: '/HireVueDevelopers',
      },
    ],
  },
  BackEndTechnologies: {
    title: 'Back End Technologies',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl: Backend,
    threeColumnContent: [
      {
        title: 'Hire Node.js Developers',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/15380/15380914.png',
        para: 'Node.js Experts Available',
        path: '/HireNodeDevelopers',
      },
      {
        title: 'Hire .NET Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2748/2748233.png',
        para: 'Skilled .NET Developers',
        path: '/Hire.NETDevelopers',
      },
      {
        title: ' .NET Core Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2748/2748233.png',
        para: 'Expert .NET Core',
        path: '/Hire.NETCoreDevelopers',
      },
      {
        title: ' Hire Laravel Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://img.icons8.com/?size=50&id=108825&format=png',
        para: 'Laravel Specialists Available',
        path: '/HireLaravelDevelopers',
      },
      {
        title: ' CodeIgniter Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://img.icons8.com/?size=80&id=kk2ZMTYED1gO&format=png',
        para: 'Experienced CodeIgniter Developers',
        path: '/HireCodeIgniterDevelopers',
      },
      {
        title: 'Hire Symfony Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://img.icons8.com/?size=32&id=CW2UFvShbHcL&format=png',
        para: 'Symfony Experts Ready',
        path: '/HireSymfonyDevelopers',
      },
      {
        title: 'Hire Django Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://img.icons8.com/?size=50&id=mUBILbYvUMq8&format.png',
        para: 'Top Django Talent',
        path: '/HireDjangoDevelopers',
      },
    ],
  },
  eCommerceandCMS: {
    title: 'e-Commerce and CMS',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl: Ecom1,
    threeColumnContent: [
      {
        title: ' Magento Developers',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://img.icons8.com/?size=50&id=EjcMMRAcoXcq&format=png',
        para: 'Skilled Magento Developers',
        path: '/HireDedicatedMagentoDevelopers',
      },
      {
        title: 'Hire Shopify Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968887.png',
        para: 'Top Shopify Talent',
        path: '/HireShopifyDevelopers',
      },
      {
        title: 'Woo Commerce',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/10382/10382342.png',
        para: 'Expert WooCommerce Developers',
        path: '/HireWooCommerceDevelopers',
      },
      {
        title: ' WordPress Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/59/59137.png',
        para: 'Skilled Professionals',
        path: '/HireDedicatedWordPressDevelopers',
      },
      {
        title: 'Hire Drupal Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/51/51930.png',
        para: 'Drupal Development Specialists',
        path: '/HireDrupalDevelopers',
      },
    ],
  },
  CloudTechnologies: {
    title: 'Cloud Technologies',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl: Cloud1,
    threeColumnContent: [
      {
        title: 'Hire AWS Engineers',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/16574/16574318.png',
        para: 'AWS Cloud Experts',
        path: '/HireAWSEngineers',
      },
      {
        title: 'Hyperledger Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1978/1978459.png',
        para: 'Hyperledger Blockchain Experts',
        path: '/HireHyperLedgerDevelopers',
      },
      {
        title: 'Smart Contract ',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/12433/12433052.png',
        para: 'Smart Contract Experts',
        path: '/HireSmartContractDevelopers',
      },
      {
        title: 'Hire dApp Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/13139/13139996.png',
        para: 'Top dApp Developers',
        path: '/HireDAPPDevelopers',
      },
      {
        title: ' WebFlow Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/3095/3095617.png',
        para: 'WebFlow Design Specialists',
        path: '/HireWebflowDeveloper',
      },
    ],
  },
  DataScienceandAnalytics: {
    title: 'Data Science and Analytics',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl: DataS,
    threeColumnContent: [
      {
        title: 'Tableau Services',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/6820/6820898.png',
        para: 'Expert Tableau Solutions',
        path: '/Tableau',
      },
      {
        title: ' Data Warehousing ',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/11629/11629080.png',
        para: 'Advanced Data Warehousing',
        path: '',
      },
    ],
  },
  Mobile: {
    title: 'Mobile',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl:Mob,
    threeColumnContent: [
      {
        title: 'Hire iOS Developers',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1240/1240942.png',
        para: 'Skilled iOS Developers',
        path: '/HireIOSDevelopers',
      },
      {
        title: 'Hire Android Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/1240/1240939.png',
        para: 'Top Android Developers',
        path: '/HireAndroidDevelopers',
      },
      {
        title: 'React Native Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/3393/3393920.png',
        para: 'Expert React Native',
        path: '/HireReactNativeDevelopers',
      },
      {
        title: 'Hybrid App Developer',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2420/2420893.png',
        para: 'Hybrid App Specialists',
        path: '/HireHybridAppDevelopers',
      },
      {
        title: 'Hire Ionic Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/772/772897.png',
        para: 'Ionic Development Experts',
        path: '/HireIonicDeveloper',
      },
      {
        title: 'Swift Developers',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/160/160190.png',
        para: 'Expert Swift Developers',
        path: '/HireSwiftDevelopers',
      },
    ],
  },
  QualityAssurance: {
    title: 'Quality Assurance',
    description: 'Find the best talent for your team with our recruitment services.',
    path: '/Recruiter',
    imgUrl:Qu,
    threeColumnContent: [
      {
        title: 'Talent Acquisition',
        description: 'Find and hire top talent for your organization.',
        icon: 'https://cdn-icons-png.flaticon.com/128/139/139910.png',
        para: 'Expert Recruiters',
        path: '',
      },
      {
        title: 'StaffAugmentation',
        description: 'Flexible staffing solutions to meet your needs.',
        icon: 'https://cdn-icons-png.flaticon.com/128/2237/2237908.png',
        para: 'Skilled Professionals',
        path: '',
      },
    ],
  },
  // Add similar objects for other Staffing sections
};

export default function NavList({ data }) {
  const themes = useTheme();
  const [hoveredSection, setHoveredSection] = useState('');
  const menuOpen = useBoolean();

  const active = useActiveLink(data.path, !!data.children);

  const mainList = data.children ? data.children.filter((list) => list.subheader !== 'Common') : [];
  const commonList = data.children
    ? data.children.find((list) => list.subheader === 'Common')
    : null;

  const handleOpenMenu = useCallback(() => {
    if (data.children) {
      menuOpen.onTrue();
      if (data.title === 'Products' && productsSections) {
        setHoveredSection(Object.keys(productsSections)[0]);
      } else if (data.title === 'Services' && servicesSections) {
        setHoveredSection(Object.keys(servicesSections)[0]);
      } else if (data.title === 'Staffing' && StaffingSections) {
        setHoveredSection(Object.keys(StaffingSections)[0]);
      } else if (data.title === 'About Us' && AboutSections) {
        setHoveredSection(Object.keys(AboutSections)[0]);
      }
    }
  }, [data.children, data.title, menuOpen]);

  const handleHover = (sectionTitle) => {
    setHoveredSection(sectionTitle);
  };

  const isSpecialSection =
    data.title === 'Products' ||
    data.title === 'Services' ||
    data.title === 'Staffing' ||
    data.title === 'About Us';

  let sections;

  if (data.title === 'Products') {
    sections = productsSections;
  } else if (data.title === 'Services') {
    sections = servicesSections;
  } else if (data.title === 'Staffing') {
    sections = StaffingSections;
  } else if (data.title === 'About Us') {
    sections = AboutSections;
  } else {
    sections = null;
  }

  return (
    <>
      <NavItem
        open={menuOpen.value}
        onMouseEnter={handleOpenMenu}
        onMouseLeave={menuOpen.onFalse}
        title={data.title}
        path={data.path}
        active={active}
        hasChild={!!data.children}
        externalLink={data.path.includes('http')}
      />

      {!!data.children && menuOpen.value && isSpecialSection && (
        <Portal>
          <Fade in={menuOpen.value}>
            <Paper
              onMouseEnter={handleOpenMenu}
              onMouseLeave={menuOpen.onFalse}
              sx={{
                top: 65,
                width: 1,
                borderRadius: 0,
                position: 'fixed',
                bgcolor: 'background.default',
                zIndex: (theme) => theme.zIndex.modal,
                boxShadow: (theme) => theme.customShadows.dialog,
              }}
            >
              <Grid container columns={15}>
                {/* First Column: List Subheaders */}
                <Grid
                  item
                  xs={3}
                  sx={{
                    overflowY: data.title === 'Services' ? 'auto' : 'visible',
                    maxHeight: data.title === 'Services' ? '90vh' : 'none',
                    bgcolor: '#ECECEC',
                    boxShadow: 10,
                  }}
                >
                  <Box sx={{ bgcolor: '#ECECEC' }}>
                    {sections &&
                      Object.keys(sections).map((section) => (
                        <Stack
                          key={section}
                          spacing={1}
                          onMouseEnter={() => handleHover(section)}
                          sx={{
                            cursor: 'pointer',
                            mb: 1,
                            position: 'relative',
                            boxShadow: '30px',
                            ...(hoveredSection === section && {
                              bgcolor: '#fff',
                              '&::after': {
                                content: '"→"',
                                position: 'absolute',
                                right: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'grey',
                                fontSize: '1.5rem',
                                transition: 'color 0.3s ease',
                              },
                            }),
                          }}
                        >
                          <ListSubheader
                            sx={{
                              p: 0,
                              typography: 'h6',
                              color: 'text.primary',
                              bgcolor: 'transparent',
                              padding: '18px',
                            }}
                          >
                            {sections[section]?.title}
                          </ListSubheader>
                        </Stack>
                      ))}
                  </Box>
                </Grid>

                {/* Second Column: Card and Three-Column Section */}
                <Grid item xs={sections[hoveredSection]?.threeColumnContent?.length <= 2 ? 7 : 12}>
                  <Box
                    gap={1}
                    display="grid"
                    gridTemplateColumns="1fr"
                    sx={{
                      p: 5,
                      height: 1,
                      position: 'relative',
                    }}
                  >
                    <Stack spacing={2}>
                      <Card
                        sx={{
                          borderRadius: 1,
                          boxShadow: (theme) => theme.customShadows.dialog,
                          transition: 'transform 0.3s ease-in-out',
                          width:
                            sections[hoveredSection]?.threeColumnContent?.length <= 2
                              ? '100%'
                              : '95%',
                          border: '2px solid #ECECEC',
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: 'white',
                            transform: 'scale(1.05)', // Slightly scale up for more emphasis
                            ...bgGradient({
                              startColor: `${alpha(themes.palette.common.black, 0.6)}`,
                              endColor: `${alpha(themes.palette.common.black, 0.7)}`,
                              direction: 'to bottom right', // Direction of the gradient
                              color: alpha(themes.palette.grey[100], 0.8),
                              imgUrl: sections[hoveredSection]?.imgUrl,
                              overlay: true, // Assuming `overlay` can apply gradient over the image
                            }),
                          },
                        }}
                      >
                        <RouterLink
                          to={sections[hoveredSection]?.path}
                          style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                          <CardActionArea>
                            <CardContent>
                              <Box>
                                <Typography variant="h3">
                                  {sections[hoveredSection]?.title}
                                </Typography>

                                <p style={{ fontSize: '14px' }}>
                                  {sections[hoveredSection]?.description}
                                </p>
                                <Button sx={{ fontSize: '13px' }} variant="contained">
                                  Learn More
                                </Button>
                              </Box>
                            </CardContent>
                          </CardActionArea>
                        </RouterLink>
                      </Card>
                      <br />
                      <Grid container spacing={2}>
                        {sections[hoveredSection]?.threeColumnContent?.map((item, index) => (
                          <Grid
                            item
                            xs={sections[hoveredSection]?.threeColumnContent?.length <= 2 ? 6 : 4}
                            key={index}
                          >
                            <Stack spacing={1} sx={{ p: 3, borderRadius: 1 }}>
                              <RouterLink to={item.path} style={{ textDecoration: 'none' }}>
                                <Box
                                  sx={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    color: '#ECECEC',
                                    backgroundImage: `url(${item.imgUrl})`, // Updated line
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                  }}
                                >
                                  <Box
                                    sx={{
                                      width: 50,
                                      height: 50,
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      bgcolor: 'primary.main',
                                      borderRadius: 1,
                                      mr: 1,
                                    }}
                                  >
                                    <SvgColor
                                      color="info"
                                      src={item.icon}
                                      alt={item.title}
                                      sx={{ width: '65%', height: '65%' }}
                                    />
                                  </Box>
                                  <Box>
                                    <Typography
                                      variant="h6"
                                      sx={{
                                        color: 'black',
                                      }}
                                    >
                                      {item.title}
                                    </Typography>
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        color: 'text.secondary',
                                        fontSize: '14px',
                                        mt: -0.2,
                                      }}
                                    >
                                      {item.para}
                                    </Typography>
                                  </Box>
                                </Box>
                              </RouterLink>
                            </Stack>
                          </Grid>
                        ))}
                      </Grid>
                    </Stack>
                  </Box>
                </Grid>

                {/* Third Column: Resources Section
                {sections[hoveredSection]?.threeColumnContent?.length <= 2 && (
                  <Grid item xs={5}>
                    <Box
                      sx={{
                        bgcolor: 'grey.200', // Grey background color
                        p: 7,
                        borderRadius: 1,
                        height: '100%',
                      }}
                    >
                      <Typography variant="h5" sx={{ mb: 2 }}>
                        Resources
                      </Typography>
                      <Grid container spacing={3}>
                        <Grid xs={7}>
                          <Stack spacing={2}>
                            <Typography variant="h6">
                              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            </Typography>
                            <Button variant="outlined" size="small">
                              Learn More
                            </Button>
                          </Stack>
                        </Grid>
                        <Grid xs={5}>
                          <img
                            src="https://rippling2.imgix.net/it-resource-the-it-leader.png"
                            alt="img1"
                          />
                        </Grid>
                      </Grid>
                      <br />
                      <br />
                      <Grid container spacing={3}>
                        <Grid xs={7}>
                          <Stack spacing={2}>
                            <Typography variant="h6">
                              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            </Typography>
                            <Button variant="outlined" size="small">
                              Learn More
                            </Button>
                          </Stack>
                        </Grid>
                        <Grid xs={5}>
                          <img
                            src="https://rippling2.imgix.net/it-resource-the-it-leader.png"
                            alt="img1"
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>
                )} */}
              </Grid>
            </Paper>
          </Fade>
        </Portal>
      )}
    </>
  );
}
NavList.propTypes = {
  data: PropTypes.object,
};

// ----------------------------------------------------------------------

function NavSubList({ subheader, isNew, cover, items }) {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleMouseEnter = (item) => setHoveredItem(item);
  const handleMouseLeave = () => setHoveredItem(null);

  const isProductOrServiceSection = subheader === 'Products' || subheader === 'Services';
  const commonList = subheader === 'Common';

  return (
    <Stack spacing={2}>
      <ListSubheader
        sx={{
          p: 0,
          typography: 'h6',
          color: 'text.primary',
          bgcolor: 'transparent',
          position: 'relative',
          cursor: isProductOrServiceSection ? 'pointer' : 'default',
          ...(isProductOrServiceSection &&
            hoveredItem === subheader && {
              bgcolor: 'action.hover',
              borderRadius: 1,
            }),
        }}
        onMouseEnter={isProductOrServiceSection ? () => handleMouseEnter(subheader) : null}
        onMouseLeave={isProductOrServiceSection ? handleMouseLeave : null}
      >
        {subheader}
        {isNew && (
          <Label color="info" sx={{ ml: 1 }}>
            New
          </Label>
        )}
      </ListSubheader>

      {!commonList && (
        <Stack spacing={2}>
          {items.map((item) => (
            <Link
              key={item.title}
              component={RouterLink}
              href={item.path}
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'text.primary',
                ...(pathname === item.path && {
                  typography: 'body1',
                  fontWeight: 'fontWeightBold',
                }),
              }}
            >
              {item.title}
            </Link>
          ))}
        </Stack>
      )}
      {commonList && (
        <Box>
          {items.map((item) => (
            <Link
              key={item.title}
              component={RouterLink}
              href={item.path}
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'text.primary',
                ...(pathname === item.path && {
                  typography: 'body1',
                  fontWeight: 'fontWeightBold',
                }),
              }}
            >
              {item.title}
            </Link>
          ))}
        </Box>
      )}
      {cover && (
        <Box
          sx={{
            position: 'relative',
            height: 160,
            width: '100%',
            overflow: 'hidden',
            borderRadius: 1,
            boxShadow: (theme) => theme.customShadows.z8,
          }}
        >
          <Image src={cover} alt="cover" layout="fill" objectFit="cover" />
        </Box>
      )}
    </Stack>
  );
}

NavSubList.propTypes = {
  subheader: PropTypes.string,
  isNew: PropTypes.bool,
  cover: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      path: PropTypes.string,
    })
  ),
};
