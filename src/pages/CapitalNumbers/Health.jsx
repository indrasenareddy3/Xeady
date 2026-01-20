import { Helmet } from 'react-helmet-async';

import HealthTechView from 'src/sections/XeadyCN/View/HealthTechView';

// ----------------------------------------------------------------------

export default function Health() {
  return (
    <>
      <Helmet>
        <title>HireTeam Page</title>
      </Helmet>
      <HealthTechView />
    </>
  );
}
