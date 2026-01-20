import { Helmet } from 'react-helmet-async';

import PayfinixView from 'src/sections/XeadyCN/Payfinix Components/PayfinixView';

// ----------------------------------------------------------------------

export default function Payfinix() {
  return (
    <>
      <Helmet>
        <title>Payfinix </title>
      </Helmet>
      <PayfinixView />
    </>
  );
}
