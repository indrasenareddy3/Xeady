import { Stack, Container, Typography } from "@mui/material";

import './S1.css';
import BtnService from "./BtnService";


export default function S1() {
    return (
        <main className="S1" style={{ marginTop: "5rem", padding: "7rem" }}>
                <Container>
                    <Stack sx={{ alignItems: 'center', color: "white", textAlign: "center" }}>
                        <Typography variant="h1">
                            Software Development Services
                        </Typography>
                        <Typography>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor.
                            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                        </Typography>
                        <Typography>
                            <BtnService />
                        </Typography>
                    </Stack>
                </Container>
            </main>
    )
}