import { Helmet } from 'react-helmet-async';

import AWSview from 'src/sections/XeadyCN/Hire Team Section/Devops Section View/AWSview';

// ----------------------------------------------------------------------

export default function AWS() {
    return (
        <>
            <Helmet>
                <title>Hire AWS Engineers</title>
            </Helmet>
            <AWSview />
        </>
    );
}
