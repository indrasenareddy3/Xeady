import { Masonry } from "@mui/lab";
import { Stack, Container, Typography } from "@mui/material";

export default function Sec3() {
    return (
        <main style={{ padding: '8rem', marginBottom: "2rem" }}>
                <Container >
                    <Stack sx={{ alignItems: 'center', fontFamily: "sans-serif" }}>
                        <Typography variant="h2">
                            Clients
                        </Typography>
                        <Typography variant="h6" fontFamily="sans-serif" sx={{ fontSize: "12px" }}>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
                        </Typography>
                    </Stack>
                    <Stack sx={{ padding: "4rem" }}>
                        <Masonry columns={6} spacing={4}>
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                        </Masonry>
                        <Masonry columns={6} spacing={4}>
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                        </Masonry>
                        <Masonry columns={7} spacing={4}>
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                        </Masonry>
                        <Masonry columns={5} spacing={8} sx={{ height: "10px", alignContent: "center" }}>
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />
                            <img src="https://www.capitalnumbers.com/images/company-profile/thomson-returns.svg" alt="" />

                        </Masonry>
                    </Stack>
                </Container>
            </main>
    )
}