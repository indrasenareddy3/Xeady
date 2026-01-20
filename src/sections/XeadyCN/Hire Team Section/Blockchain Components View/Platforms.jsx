import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

const Images = [
    "https://cdn-icons-png.flaticon.com/128/6291/6291313.png",
    "https://cdn-icons-png.flaticon.com/128/12450/12450938.png",
    "https://cdn-icons-png.flaticon.com/128/5579/5579344.png",
    "https://cdn-icons-png.flaticon.com/128/7568/7568486.png",
    "https://cdn-icons-png.flaticon.com/128/9085/9085934.png",
    "https://cdn-icons-png.flaticon.com/128/6137/6137008.png",
    "https://cdn-icons-png.flaticon.com/128/5759/5759705.png",
    "https://cdn-icons-png.flaticon.com/128/6291/6291313.png",
    "https://cdn-icons-png.flaticon.com/128/10086/10086806.png",
]



const SERVICES = [
    {
        title: 'Ethereum',
        description: 'Leading smart contract platform for decentralized applications.  ',
        icon: 'https://cdn-icons-png.flaticon.com/128/7825/7825880.png',
    },
    {
        title: 'Polygon',
        description: 'Scalable and interoperable Ethereum layer 2 solution.  ',
        icon: 'https://cdn-icons-png.flaticon.com/128/649/649729.png',
    },
    {
        title: ' Binance',
        description: 'High-performance blockchain for decentralized money and smart contracts.  ',
        icon: Images[3],
    },
    {
        title: 'EOS',
        description: 'High-speed blockchain with scalable dApp support.  ',
        icon: 'https://cdn-icons-png.flaticon.com/128/7829/7829589.png',
    },
    {
        title: ' Cardano',
        description: 'Secure and sustainable blockchain with a focus on interoperability.  ',
        icon: "https://cdn-icons-png.flaticon.com/128/12093/12093155.png",
    },
    {
        title: 'Solana',
        description: 'Ultra-fast blockchain with low transaction costs. ',
        icon: "https://cdn-icons-png.flaticon.com/128/6001/6001833.png",
    },
    {
        title: 'MoonBeam',
        description: 'Ethereum-compatible smart contract platform on Polkadot. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/10464/10464533.png',
    },
    {
        title: 'Near',
        description: ' Developer-friendly blockchain with scalable infrastructure.  ',
        icon: Images[8],
    },
    {
        title: 'Fantom',
        description: 'High-speed consensus mechanism for decentralized applications  ',
        icon: Images[8],
    },
    {
        title: 'Avalanche',
        description: ' Highly scalable blockchain with sub-second finality.  ',
        icon: Images[8],
    },
    {
        title: 'XinFin',
        description: 'Hybrid blockchain for global trade and finance.  ',
        icon: Images[8],
    },
    {
        title: 'Optimum',
        description: 'Layer 2 scaling solution for Ethereum.  ',
        icon: Images[8],
    },
    {
        title: 'Aurora',
        description: 'Ethereum-compatible platform on NEAR for dApps.  ',
        icon: Images[8],
    },
    {
        title: 'Cronos',
        description: 'Blockchain network interoperable with Ethereum and Cosmos.  ',
        icon: 'https://cdn-icons-png.flaticon.com/128/10755/10755901.png',
    },
    {
        title: 'xDai/Gnosis',
        description: 'Stable payments and scalable Ethereum-compatible chain.  ',
        icon: Images[8],
    },
    {
        title: 'Telos EVM',
        description: 'High-performance blockchain compatible with the Ethereum Virtual Machine (EVM).  ',
        icon: Images[8],
    },


];

// ----------------------------------------------------------------------

export default function Platforms() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },



            }}
        >
            <Typography variant="h2">Blockchain Platforms We Support</Typography>
            <Typography variant='body' sx={{ fontSize: "19px", color: "text.secondary" }}><br />
                We provide dApp solutions for a variety of networks, including the following, through our team of full stack developers and Blockchain engineers.
            </Typography>

            {/* <Typography
                sx={{
                    mt: 3,
                    mx: 'auto',
                    maxWidth: 480,
                    color: 'text.secondary',
                    mb: { xs: 8, md: 10 },
                }}
            >
                Nunc nonummy metus. Donec elit libero, sodales nec, volutpat a, suscipit non, turpis.
            </Typography> */}

            <Box
                sx={{
                    rowGap: 8,
                    columnGap: 7.9,
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(1, 1fr)',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(4, 1fr)',
                    },
                    marginTop: "5rem"

                }}
            >
                {SERVICES.map((value) => (
                    <div key={value.title}>
                        <SvgColor
                            src={value.icon}
                            color="info"
                            sx={{
                                width: 64,
                                height: 64,
                                mx: 'auto',
                                bgcolor: 'primary.main',
                            }}
                        />

                        <Typography variant="h5" sx={{ mt: 5, mb: 2 }}>
                            {value.title}
                        </Typography>

                        <Typography sx={{ color: 'text.secondary', fontFamily: 'sans-serif', fontSize: "19px" }}> {value.description} </Typography>
                    </div>
                ))}
            </Box>
        </Container>
    );
}
