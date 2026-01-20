
import { Stack, Typography } from "@mui/material";

import './Open.css';






export default function Open() {
    return (
        <Stack style={{ marginTop: "-3rem", textAlign: "center" }}>
                <Typography>
                    <button className="Open" type="button">SEE CURRENT OPENINGS</button>
                </Typography>

            </Stack>
    )
}