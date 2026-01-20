
import { Stack, Typography } from "@mui/material";

import './LoadMore.css';




export default function LoadMore() {
    return (
        <Stack style={{ marginTop: "5rem", textAlign: "center" }}>
                <Typography>
                    <button className="load" type="button">CLICK TO LOAD MORE</button>
                </Typography>

            </Stack>
    )
}