import { Stack, Typography } from "@mui/material";

import './Book.css';


export default function Button() {
    return (

        <Stack style={{ alignItems: "center", marginTop: "3rem", marginLeft: "-3rem" }}>
                <Typography>
                    <button className="BookButton" type="button">BOOK A CALL</button>
                </Typography>
                <Typography>
                    <a className="Sec" href="">Or, Use this form to tell us about your needs.</a>
                </Typography>
            </Stack>
    )
}