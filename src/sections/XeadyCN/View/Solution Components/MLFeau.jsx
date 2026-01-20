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
        title: 'Object Detection',
        description: 'Object detection, which is essential for applications like driverless cars and security monitoring, finds and recognizes things inside pictures or videos. It improves efficiency and safety by giving systems the ability to identify and react to items of interest. ',
        icon: "https://cdn-icons-png.flaticon.com/128/8654/8654837.png",
    },
    {
        title: 'Image Classification',
        description: 'Image classification is a critical process that divides images into pre-established classes for content filtering and medical diagnoses. It gives systems the ability to comprehend image content and decide according to recognized categories.',
        icon: "https://cdn-icons-png.flaticon.com/128/4232/4232144.png",
    },
    {
        title: ' Face Recognition',
        description: 'Security systems and customized user experiences depend on Face Recognition, which recognizes and authenticates individual individuals in pictures or videos. Recognition enables systems to adjust interactions to specific users. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/2415/2415155.png',
    },
    {
        title: 'Instant Segmentation',
        description: ' Manage the business application life cycle from launch to retirement. Silently push corporate software to devices, control volume licensing, and add unapproved apps to a black list. ',
        icon: "https://cdn-icons-png.flaticon.com/128/14200/14200835.png",
    },
    {
        title: 'Semantic Segmentation',
        description: 'Used in medical imaging and autonomous driving, semantic segmentation gives class labels to individual pixels in images. By separating objects and backgrounds according to semantic categories, it offers a thorough comprehension of the content of images.',
        icon:"https://cdn-icons-png.flaticon.com/128/2677/2677799.png",
    },
    {
        title: ' Object Tracking',
        description: 'Object tracking, which is necessary for applications like driverless cars, sports analytics, and surveillance, follows and keeps an eye on objects in video sequences. It guarantees ongoing observation and comprehension of dynamic object movements. ',
        icon:"https://cdn-icons-png.flaticon.com/128/1990/1990839.png",
    },
    {
        title: 'Face Detection',
        description: 'Face detection locates and recognizes human faces in pictures or videos, allowing for a variety of uses, including photo tagging, access control and authentication systems, and security monitoring. ',
        icon: "https://cdn-icons-png.flaticon.com/128/2706/2706914.png",
    },
    {
        title: 'Liveliness Detection',
        description: 'By examining facial expressions or biological cues like heartbeat or blinking, lively detection confirms the existence of the user. When used in authentication procedures and security systems, it guarantees real-time interactions with people, thwarting fraud and spoofing. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/17785/17785592.png',
    },
    {
        title: 'Text Detection',
        description: 'Text detection helps with applications like augmented reality overlays, document analysis, and optical character recognition (OCR) that improve accessibility and information retrieval by locating and identifying text inside images or videos. ',
        icon: 'https://cdn-icons-png.flaticon.com/128/10414/10414088.png',
    },

];

// ----------------------------------------------------------------------

export default function MLFeau() {
    return (
        <Container
            sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: { xs: 10, md: 15 },
               
            }}
        >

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
                        md: 'repeat(3, 1fr)',
                    },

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
                                color:"primary.main"
                                
                            }}
                        />

                        <Typography variant="h4" sx={{ mt: 5, mb: 2 }}>
                            {value.title}
                        </Typography>

                        <Typography sx={{ color: 'text.secondary', fontFamily: 'sans-serif', fontSize: "18px" }}> {value.description} </Typography>
                    </div>
                ))}
            </Box>
        </Container>
    );
}
