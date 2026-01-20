import Header from 'src/layouts/main/header';
import Footer from 'src/layouts/main/footer';

import SujanaHero from './SujanaHero';
import SujanaAbout from './SujanaAbout';
import SujanaClients from './SujanaClients';
import SujanaOfferings from './SujanaOfferings';
import SujanaHighlights from './SujanaHighlights';

export default function SujanaView() {
  return (
    <>
      <Header />
      <SujanaHero />
      <SujanaAbout/>
      <SujanaHighlights/>
      <SujanaOfferings/>
      <SujanaClients/>
      <Footer/>
    </>
  );
}
