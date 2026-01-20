import { Helmet } from 'react-helmet-async';

import UtinixView from 'src/sections/XeadyCN/Utinix Components/UtinixView';

// ----------------------------------------------------------------------

export default function Utinix() {
  return (
    <>
      <Helmet>
        <title>Utinix</title>
      </Helmet>
      <UtinixView />
    </>
  );
}
