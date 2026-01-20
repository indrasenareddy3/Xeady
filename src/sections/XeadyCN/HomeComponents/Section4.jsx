// import { Card, Container, Grid, Stack, Typography } from "@mui/material";
// import { useSettingsContext } from "src/components/settings";


// // import '../HomeComponents/Button.css';


// // Replace these with actual logo URLs
// const logos = {
//     python: "src/assets/prog_imgs/python.png",
//     java: "src/assets/prog_imgs/java.png",
//     javascript: "src/assets/prog_imgs/js.png",
//     swift: "src/assets/prog_imgs/swift.png",
//     kotlin: "https://www.capitalnumbers.com/images/pool-icon-home/kotlin-icon.svg",
//     typescript: "src/assets/prog_imgs/typescript.png",
//     nodejs: "src/assets/prog_imgs/nodejs.png",
//     react: "https://www.capitalnumbers.com/images/pool-icon-home/react-icon.svg",
//     angular: "https://www.capitalnumbers.com/images/pool-icon-home/angular-icon.svg",
//     vuejs: "https://www.capitalnumbers.com/images/pool-icon-home/vue-js-icon.svg",
//     django: "https://www.capitalnumbers.com/images/new_nav_icon/skill/django.svg",
//     aspnet: "https://www.capitalnumbers.com/images/pool-icon-home/dotnet-icon.svg",
//     laravel: "https://www.capitalnumbers.com/images/pool-icon-home/laravel-icon.png",
//     woocommerce: "https://www.capitalnumbers.com/images/new_nav_icon/skill/icon-woocommerce.svg",
//     shopify: "src/assets/prog_imgs/shopify.png",
//     magento: "src/assets/prog_imgs/magento.png",
//     wordpress: "src/assets/prog_imgs/python.png",
//     drupal: "src/assets/prog_imgs/social.png",
//     unity: "https://www.capitalnumbers.com/images/portfolio/t-icon-svg-unity3d.svg",
//     unrealengine: "https://www.capitalnumbers.com/images/pool-icon-home/unreal-engine-icon.svg",
//     arkit: "https://www.capitalnumbers.com/images/pool-icon-home/arkit-icon.svg",
//     arcore: "https://www.capitalnumbers.com/images/pool-icon-home/google-arcore-icon.svg",
//     aws: "https://www.capitalnumbers.com/images/new_nav_icon/skill/aws.svg",
//     microsoftazure: "src/assets/prog_imgs/azure.png",
//     googlecloud: "src/assets/prog_imgs/google-cloud.png",
//     csharp: "https://www.capitalnumbers.com/images/new_nav_icon/skill/c-sharp-nav.svg",
//     kubernetes: "https://www.capitalnumbers.com/images/devopps/tnt-icon5.svg",
//     docker: "https://www.capitalnumbers.com/images/devopps/tnt-icon4.svg",
//     terraform: "src/assets/prog_imgs/terraform.png",
//     jenkins: "https://www.capitalnumbers.com/images/devopps/stack-icon9.svg",


//     // Add more languages as needed
// };

// const languages = ["Python", "Java", "JavaScript", "CSharp", "Swift", "Kotlin", "Typescript", "Nodejs", "React", "Angular", "Vuejs", "Django",
//     "ASPNet", "Laravel", "WooCommerce", "Shopify", "Magento", "Wordpress", "Drupal", "Unity", "UnrealEngine", "ARKit", "ARCore", "AWS", "MicrosoftAzure",
//     "Googlecloud", "Kubernetes", "Docker", "Terraform", "Jenkins"
// ];

// export default function Section4() {
//     const settings = useSettingsContext()
//     const generateCards = () => {
//         return languages.map((language) => (
//             <Grid key={language} item xs={4} sm={3} md={2} lg={2} xl={2} >
//                 <Card style={{ padding: "0.5rem", borderRadius: "1px", textAlign: "center" }}>
//                     <Grid container justifyContent="center" alignItems="center" direction="column" style={{ height: "100%" }}>
//                         <img
//                             src={logos[language.toLowerCase()]}
//                             alt={`${language} Logo`}
//                             style={{ maxWidth: "50%", maxHeight: "25px" }}
//                         />
//                         <Typography variant="caption" style={{ marginTop: "0.5rem" }}>
//                             {language}
//                         </Typography>
//                     </Grid>
//                 </Card>
//             </Grid>
//         ));
//     };


//     return (
//         <main style={{ padding: "4rem", backgroundColor: "#F2F3F5" }}>
//             <Container>
//                 <Stack style={{ alignItems: "center" }}>
//                     <Typography variant="h2">
//                         Hire Experts in Today&apos;s Leading Technologies
//                     </Typography>
//                     <Typography variant="h4">
//                         Empower Your Digital Transformation with Expertise in <br />
//                     </Typography>
//                     <Typography variant="h4">
//                         Cutting-Edge Tools and Frameworks
//                     </Typography>
//                 </Stack>
//             </Container>
//             <br /><br />
//             <Container maxWidth={settings.themeStretch ? false : 'lg'}>
//                 <Grid container spacing={0.1}>
//                     <Grid item container xs={8} spacing={1} sx={{ padding: "5rem" }}>
//                         {generateCards()}
//                     </Grid>
//                     <Grid item container xs={4}>
//                         <Typography>
//                             Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
//                             Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec,
//                             pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec,
//                             vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede
//                             Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut,
//                             imperdiet.

//                         </Typography>
//                         <Typography>
//                             <Stack style={{ alignItems: "center", marginTop: "3rem", marginLeft: "-1rem" }}>
//                                 <Typography>
//                                     <button className="BookButton" type="button">BOOK A CALL</button>
//                                 </Typography>
//                                 <Typography>
//                                     <a className="Sec1" href="">Or, Use this form to tell us about your needs.</a>
//                                 </Typography>
//                             </Stack>
//                         </Typography>
//                     </Grid>
//                 </Grid>
//             </Container>
//         </main>
//     );
// }
