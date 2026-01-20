import { Helmet } from 'react-helmet-async';

import BackendView from 'src/sections/XeadyCN/Web Components/BackendView';

// ----------------------------------------------------------------------

export default function Back() {
  return (
    <>
      <Helmet>
        <title>Hire Expert Backend Developers</title>
      </Helmet>
      <BackendView />
    </>
  );
}
