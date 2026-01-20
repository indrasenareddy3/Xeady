
import { Stack, Typography } from "@mui/material";

import './HomeComponents/ReadMore.css';






export default function ReadMore() {
    return (
        <Stack style={{ alignItems: "center", marginTop: "3rem" }}>
                <Typography>
                    <button className="BookButton1" type="submit">READ MORE BLOG POSTS</button>
                </Typography>

            </Stack>
    )
}