
import { Stack, Typography } from "@mui/material";

import './BookButton2.css';




export default function BookCallButton() {
    return (
        <Stack style={{ alignItems: "center", marginTop: "3rem", marginLeft: "5rem" }}>
                <Typography>
                    <button className="BookButton" type="button">BOOK A CALL</button>
                </Typography>
                <Typography>
                    <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
                </Typography>
            </Stack>
    )
}