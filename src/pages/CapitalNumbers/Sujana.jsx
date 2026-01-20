import { Helmet } from 'react-helmet-async';

import SujanaView from 'src/sections/XeadyCN/Sujana Components/SujanaView';

// ----------------------------------------------------------------------

export default function Sujana() {
  return (
    <>
      <Helmet>
        <title>Sujana</title>
      </Helmet>
      <SujanaView />
    </>
  );
}
