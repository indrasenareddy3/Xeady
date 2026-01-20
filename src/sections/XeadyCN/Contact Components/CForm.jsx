// import { Card, Container, Grid, Stack, TextField, Typography } from "@mui/material";
// import SendButton from "../HomeComponents/SendButton";

// export default function CForm() {
//     return (
//         <>
//             <main style={{ padding: "7rem" }}>
//                 <Container>
//                     <Grid container>
//                         <Grid xs={6}>
//                             <Typography sx={{ textAlign: "center" }}>
//                                 Loreum Ipsum Loreum:
//                             </Typography>
//                             <br />
//                             <Stack direction="row" spacing={12} sx={{ justifyContent: "center" }}>
//                                 <Typography>
//                                     <img src="https://www.capitalnumbers.com/images/contact-us/new-logo1.svg" alt="" />
//                                 </Typography>
//                                 <Typography>
//                                     <img src="https://www.capitalnumbers.com/images/contact-us/logo11.svg" alt="" />
//                                 </Typography>
//                             </Stack><br /><br />
//                             <Stack direction="row" spacing={18} sx={{ justifyContent: "center" }}>
//                                 <Typography>
//                                     <img src="https://www.capitalnumbers.com/images/contact-us/logo14.svg" alt="" />
//                                 </Typography>
//                                 <Typography>
//                                     <img src="https://www.capitalnumbers.com/images/contact-us/logo15.svg" alt="" />
//                                 </Typography>
//                             </Stack><br /><br />
//                             <Stack direction="row" spacing={18} sx={{ justifyContent: "center" }}>
//                                 <Typography>
//                                     <img src="https://www.capitalnumbers.com/images/contact-us/logo12.svg" alt="" />
//                                 </Typography>
//                                 <Typography>
//                                     <img src="https://www.capitalnumbers.com/images/contact-us/logo13.svg" alt="" />
//                                 </Typography>
//                             </Stack>
//                         </Grid>
//                         <Grid xs={6}>
//                             <Card sx={{ padding: "3rem", height: "700px", marginTop: "-20rem" }}>
//                                 <Stack spacing={2} sx={{ textAlign: "center" }}>
//                                     <Typography variant="h3">
//                                         Let's Talk
//                                     </Typography>
//                                     <Typography>
//                                         Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
//                                         Aenean commodo ligula eget dolor. Aenean massa.
//                                     </Typography>
//                                     <Typography>
//                                         Loreum@Ipsum.com
//                                     </Typography>
//                                 </Stack><br />
//                                 <Stack spacing={2}>
//                                     <Typography variant="h6">
//                                         PERSONAL DETAILS
//                                     </Typography>
//                                     <Typography>
//                                         <Stack direction="row" spacing={7}>
//                                             <Typography>
//                                                 <TextField id="standard-basic" label="Your Name *" variant="standard" sx={{ width: "120%" }} />
//                                             </Typography>
//                                             <Typography>
//                                                 <TextField id="standard-basic" label="Mobile Number" variant="standard" sx={{ width: "120%" }} />
//                                             </Typography>
//                                         </Stack>
//                                     </Typography>
//                                     <Typography>
//                                         <Stack direction="row" spacing={7}>
//                                             <Typography>
//                                                 <TextField id="standard-basic" label="Work Email *" variant="standard" sx={{ width: "120%" }} />
//                                             </Typography>
//                                             <Typography>
//                                                 <TextField id="standard-basic" label="Company" variant="standard" sx={{ width: "120%" }} />
//                                             </Typography>

//                                         </Stack><br />
//                                         <Typography>
//                                             <TextField fullWidth rows={6} multiline id="standard-basic" label="Your Message/ Requirements *" variant="standard" />
//                                         </Typography>
//                                     </Typography>
//                                     <Typography>
//                                         <SendButton />
//                                     </Typography>
//                                 </Stack>
//                             </Card>
//                         </Grid>
//                     </Grid>
//                 </Container>
//             </main>
//         </>
//     )
// }