import { Stack, Typography } from "@mui/material";

import './BtnSer.css';

export default function BtnService() {
    return (
        <Stack style={{ alignItems: "center", marginTop: "3rem" }}>
                <Typography>
                    <button className="btn" type="button">BOOK A CALL</button>
                </Typography>
                <Typography>
                    <a className="Sect" href="">Or, Use this form to tell us about your needs.</a>
                </Typography>
            </Stack>
    )
}