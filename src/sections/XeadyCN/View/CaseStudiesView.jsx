import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";
import MarketingCaseStudiesPage from "src/pages/marketing/case-studies";

import MarketingLandingFreeSEO from "src/sections/_marketing/landing/marketing-landing-free-seo";


export default function CaseStudiesView() {
    return (
        <>
            <Header /><br /><br />
            {/* <Cover /> */}

            <MarketingCaseStudiesPage />
            <MarketingLandingFreeSEO />

            {/* <Sec10 /> */}

            <Footer />

        </>
    )
}