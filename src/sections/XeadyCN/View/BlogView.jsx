import Header from "src/layouts/main/header";
import Footer from "src/layouts/main/footer";

import CardsBlog from "../Blog Components/CardsBlog";
import CardsBlog2 from "../Blog Components/CardBlog2";
import LargeCards from "../Blog Components/LargeCards";

// import ElearningCourseList from "src/sections/_elearning/list/elearning-course-list";
// import ElearningCoursesView from "src/sections/_elearning/view/elearning-courses-view";
// import Blog2 from "../Blog Components/Blog2";

export default function BlogView() {


    const cardposts = [{
        id: 7,
        title: "Ten Essential Node.js Packages for Today's Development Requirements ",
        description: "Essential packages available for Node.js include Express.js for APIs, Socket.io for real-time communication, Mongoose for MongoDB integration, Lodash for data manipulation, Axios for HTTP requests, jsonwebtoken and Passport.js for authentication, and Helmet for security headers. When combined, they improve application functionality and expedite development. ",
        coverUrl: "https://cdn-cjmik.nitrocdn.com/UjszoEMIGzQLBmRYICliaPmdTnvQlovN/assets/images/optimized/rev-50ab52b/www.aalpha.net/wp-content/uploads/2021/10/Best-Practices-for-Node.js-Development.png",

    },


    ]

    const cardposts2 = [{
        id: 8,
        title: "How Can You Convert Your Magento 1 to Magento 2 E-Commerce Store? ",
        description: "A meticulous preparation process is needed when moving your eCommerce store from Magento 1 to Magento 2. Make a thorough plan for the migration of your data, themes, extensions, and testing after evaluating your current configuration. For a smooth transition, think about asking knowledgeable developers or experts for assistance. Set maintenance mode to off before you migrate your Magento 1 store to reduce downtime. After the migration, make sure the Magento 2 store is fully tested. Tell stakeholders and customers about the change and provide assistance as needed. ",
        coverUrl: "https://www.weblineindia.com/wp-content/uploads/2020/02/magento-migration.jpg",

    },


    ]



    return (
        <>
            <Header />

            <br /><br /><br /><br /><br /><br />
            <LargeCards posts={cardposts} />
            <CardsBlog />
            {/* <ElearningCoursesView /> */}
            <LargeCards posts={cardposts2} />

            <CardsBlog2 />
            {/* <MarketingPostsView />
            <TravelPostsView /> */}


            <Footer />

        </>
    )
}