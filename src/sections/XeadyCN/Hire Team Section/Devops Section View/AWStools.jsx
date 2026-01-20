import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

const CATEGORIES = [
    {
        label: 'GitHub',
        icon: 'https://cdn-icons-png.flaticon.com/128/2111/2111432.png',
        path: '#',
    },
    {
        label: 'GitLab',
        icon: 'https://cdn-icons-png.flaticon.com/128/5968/5968853.png',
        path: '#',
    },
    {
        label: 'Grafana',
        icon: 'src/assets/prog_imgs/js.png',
        path: '#',
    },
    {
        label: 'Docker',
        icon: 'https://cdn-icons-png.flaticon.com/128/15466/15466088.png',
        path: '#',
    },
    {
        label: 'Kubernetes',
        icon: 'https://www.capitalnumbers.com/images/pool-icon-home/kotlin-icon.svg',
        path: '#',
    },
    {
        label: 'EC2',
        icon: 'src/assets/prog_imgs/typescript.png',
        path: '#',
    },
    {
        label: 'EKS',
        icon: 'src/assets/prog_imgs/nodejs.png',
        path: '#',
    },
    { label: 'S3', icon: 'https://www.capitalnumbers.com/images/pool-icon-home/react-icon.svg', path: '#' },
    { label: 'Amazon RDS', icon: 'https://www.capitalnumbers.com/images/pool-icon-home/angular-icon.svg', path: '#' },
    { label: 'Route 53', icon: 'https://www.capitalnumbers.com/images/pool-icon-home/vue-js-icon.svg', path: '#' },
    { label: 'API Gateway', icon: 'https://cdn-icons-png.flaticon.com/128/14889/14889006.png', path: '#' },
    {
        label: 'Chef',
        icon: 'https://cdn-icons-png.flaticon.com/128/450/450166.png',
        path: '#',
    },
];

// ----------------------------------------------------------------------

export default function AWStools() {
    return (
        <Container
            sx={{
                py: { xs: 5, md: 8 },

            }}
        >
            <Typography
                variant="h3"
                sx={{
                    mb: 8,
                    textAlign: { xs: 'center', md: 'unset' },
                }}
            >
                <Stack style={{ textAlign: "center" }} spacing={3}>
                    <Typography variant="h2">
                        Tools & Technologies We Use
                    </Typography>
                    <Typography variant='body1' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                        A Look Inside Our Toolkit: Examining the Wide Range of Instruments and Technologies We Use to Promote Innovation and Excellence
                    </Typography>
                </Stack>
            </Typography>

            <Box
                gap={3}
                display="grid"
                gridTemplateColumns={{
                    xs: 'repeat(2, 1fr)',
                    sm: 'repeat(4, 1fr)',
                    md: 'repeat(6, 1fr)',
                }}
            >
                {CATEGORIES.map((category) => (
                    <Stack
                        key={category.label}
                        alignItems="center"
                        justifyContent="center"
                        sx={{
                            px: 1,
                            py: 3,
                            borderRadius: 2,
                            cursor: 'pointer',
                            border: (theme) => `solid 1px ${alpha(theme.palette.grey[500], 0.24)}`,
                            '&:hover': {
                                boxShadow: (theme) => `0 0 0 2px ${theme.palette.text.primary}`,
                            },
                        }}
                    >
                        <Box
                            sx={{
                                mb: 2,
                                p: 1.5,
                                bgcolor: 'background.neutral',
                                borderRadius: '50%',
                            }}
                        >
                            <Image src={category.icon} sx={{ width: 40, height: 40 }} />
                        </Box>

                        <TextMaxLine variant="subtitle2" line={1}>
                            {category.label}
                        </TextMaxLine>
                    </Stack>
                ))}
            </Box>
        </Container>
    );
}
