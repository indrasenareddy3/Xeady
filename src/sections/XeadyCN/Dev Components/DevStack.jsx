import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

const COLORS = ['primary', 'secondary', 'success', 'warning'];

const SERVICES = [
    {
        name: 'Source Code Repository',
        content: 'Centralizing code management for smooth collaboration and version control is made possible by our DevOps Stack Source Code Repository. To guarantee code integrity and promote effective development processes, we put in place reliable repositories.',

    },
    {
        name: 'Log Management',
        content: 'The central and effective processing of system logs is ensured by our DevOps Stacks Log Management component.To ensure the dependability and efficiency of the system, we employ strong monitoring, analysis, and troubleshooting solutions.',

    },
    {
        name: 'Security',
        content: 'Our DevOps Stacks foundational component, security, includes all-encompassing safeguards for your data and infrastructure. We give security top priority during every phase of development and implementation, from encryption to access control.',

    },
    {
        name: 'Container Image Registry',
        content: 'A crucial component of our DevOps Stack, the Container Image Registry centralizes the management and storage of container images. Our registries are scalable and secure, making deployment easier and ensuring consistency between environments.',

    },
    {
        name: 'IAC & Configuration Management',
        content: 'Infrastructure provisioning and administration are automated by IAC & Configuration administration, a key component of our DevOps Stack. We put into practice reliable solutions for uniform setup across environments, guaranteeing your operation scalability.',

    },
    {
        name: 'Continuous Deployment',
        content: 'One of the main components of our DevOps Stack, Continuous Deployment, automates the release process to guarantee dependable and timely product delivery. We provide smooth pipelines that enable the effective deployment of code updates across environments.',

    },
    {
        name: 'Collaborate',
        content: 'Our DevOps Stack is built around collaboration. In order to promote collaboration, communication, and knowledge exchange across development, operations, and other stakeholders, we offer procedures and tools that will increase productivity and creativity.',

    },
    {
        name: 'Clouds',
        content: 'Essential to our DevOps Stack are cloud services. Our utilization of cloud platforms facilitates the deployment and management of the applications and infrastructure with ease, since they offer scalability , Quality, flexibility, and reliability.',

    },
    {
        name: 'Build Tools',
        content: 'Build tools, which automate code packaging, testing, and compilation, are crucial parts of our DevOps stack. To expedite the build process and guarantee reliable, high-quality software delivery, we make use of industry-leading tools.',

    },
    {
        name: 'Security Scanning',
        content: 'Finding vulnerabilities and threats in your infrastructure and codebase is what security scanning, a crucial component of our DevOps stack, does. To establish strong security measures and guard against any risk, we use proactive scanning techniques.',

    },
    {
        name: 'Alert & Monitoring',
        content: 'Providing real-time insights into system health and performance, monitoring services are essential components of our DevOps stack. Optimal uptime, dependability are ensured by proactive configuration of alerts and deployment of strong monitoring systems.',

    },
    {
        name: 'Code Analysis',
        content: 'A fundamental component of our DevOps stack, code analysis offers in-depth understanding of code quality, security, and performance. To find problems early and guarantee the delivery of high-quality software, we use sophisticated analysis techniques.',

    },







];

// ----------------------------------------------------------------------

export default function DevStack() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 10 },
                marginTop: "-3rem"

            }}
        >
            <Stack spacing={3}>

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


            </Stack>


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
