import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { bgGradient } from 'src/theme/css';

// ----------------------------------------------------------------------

export default function News2() {
    const theme = useTheme();

    return (
        <Box
            sx={{
                ...bgGradient({
                    color: `${alpha(theme.palette.grey[900], 0.88)}`,
                    imgUrl: '/assets/images/career/career_newsletter.jpg',
                }),
                py: 15,
            }}
        >
            <Container >
                <Stack spacing={3} alignItems="center" sx={{ color: 'common.white', textAlign: 'center' }}>
                    <Typography variant="h2">Ready to talk about legacy software modernization?</Typography>

                    <Typography>
                        Subscribe to get updated on latest and relevant career opportunities
                    </Typography>

                    <Container style={{ textAlign: "center" }}>
                        <Button variant="contained" color="primary" size="large" href='/HomeLanding/Contact'>
                            BOOK A CALL
                        </Button>
                    </Container>
                </Stack>
            </Container>
        </Box>
    );
}
