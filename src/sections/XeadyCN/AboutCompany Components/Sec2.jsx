import { Stack, Container, Typography } from "@mui/material";

import BookB from "./BookB";

export default function Sec2() {
    return (
        <main style={{ padding: "5rem", backgroundColor: "#F2F3F5" }}>
                <Container>
                    <Stack sx={{ alignContent: "center", padding: "5rem", marginLeft: "3rem" }}>
                        <Typography sx={{ fontSize: "19px", fontFamily: "sans-serif", textAlign: "center" }}>
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                            Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec,
                            pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim.
                            Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
                            imperdiet a, venenatis vitae, justo.
                            <br /><br />
                            Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu,
                            consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra
                            nulla ut metus varius laoreet.
                            Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi.
                        </Typography>
                    </Stack>
                    <BookB />
                </Container>
            </main>
    )
}