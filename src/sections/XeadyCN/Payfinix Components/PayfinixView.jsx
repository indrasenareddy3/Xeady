import { Typography } from '@mui/material';

import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';

import PayHero from './PayHero';
import Advantages from './Advantages';
import PayServices from './PayServices';
import PayfinixClients from './PayfinixClients';

export default function PayfinixView() {
  return (
    <>
      <Header />
      <PayHero />
      <Typography variant="h2" sx={{ textAlign: 'center' }}>
        Payfinix Multiple Services
      </Typography>
      <PayServices />
      <main style={{backgroundColor:"#f2f2f2"}}>
      <Advantages />
      </main>
      <PayfinixClients />
      <Footer />
    </>
  );
}
