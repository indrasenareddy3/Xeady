
import { Stack, Typography } from "@mui/material";

// import '../AboutCompany Components/BookB.css';






export default function BookB() {
    return (
        <Stack style={{ marginTop: "3rem", textAlign: "center", marginLeft: "6rem" }}>
                <Typography>
                    <button className="BookButton" type="button">BOOK A CALL</button>
                </Typography>
                <Typography>
                    <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
                </Typography>
            </Stack>
    )
}