import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

// ----------------------------------------------------------------------

const CORE_VALUES = [
  {
    title: 'Quick and seamless setup',
    icon: 'https://cdn-icons-png.flaticon.com/128/826/826073.png',
  },
  {
    title: 'No upfront investment required',
    icon: 'https://cdn-icons-png.flaticon.com/128/3133/3133448.png',
  },
  {
    title: 'Reliable technology with leading success metrics',
    icon: 'https://cdn-icons-png.flaticon.com/128/9626/9626716.png',
  },
  {
    title: 'User-friendly, secure application',
    icon: 'https://cdn-icons-png.flaticon.com/128/9662/9662287.png',
  },
  {
    title: 'Supports over 10 languages',
    icon: 'https://cdn-icons-png.flaticon.com/128/888/888878.png',
  },
  {
    title: '24/7 assistance from personal relationship managers',
    icon: 'https://cdn-icons-png.flaticon.com/128/2011/2011994.png',
  },
];

// ----------------------------------------------------------------------

export default function Advantages() {
  return (
    <Container
      sx={{
        textAlign: 'center',
        pt: { xs: 5, md: 10 },
        pb: { xs: 5, md: 15 },
      }}
    >
      <Typography variant="h2" sx={{ mb: { xs: 8, md: 10 } }}>
        Payfinix Advantage
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 4, // Space between cards
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
        }}
      >
        {CORE_VALUES.map((value) => (
          <Card key={value.title} sx={{ width: 300, height: 250, mx: 'auto' }}>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <CardMedia
                component="img"
                image={value.icon}
                alt={value.title}
                sx={{
                  width: 64,
                  height: 64,
                  mb: 2,
                  mt: 3
                }}
              />

              <Typography variant="h6" sx={{  color: 'text.secondary' }}>
                {value.title}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
