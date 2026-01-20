import { Stack, Container, Typography } from "@mui/material";

export default function TextCaro() {
    return (
        <main style={{ height: "17rem", padding: "3rem" }}>
                <Container>
                    <Stack sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" >
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et
                        </Typography>
                        <Typography variant="h6">
                            magnis dis parturient montes.
                        </Typography>
                    </Stack>
                </Container>

            </main>
    )
}