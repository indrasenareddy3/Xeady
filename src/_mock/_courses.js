import { _mock } from './_mock';
import { _Core, _tags } from './assets';

// ----------------------------------------------------------------------

const TEACHERS = [...Array(5)].map((_, index) => ({
  id: _mock.id(index),
  role: _mock.role(index),
  name: _mock.fullName(index),
  avatarUrl: _mock.image.avatar(index),
  totalCourses: 48,
  totalReviews: 3458,
  totalStudents: 18000,
  ratingNumber: _mock.number.rating(index),
}));

const LESSONS = [...Array(9)].map((_, index) => ({
  id: _mock.id(index),
  duration: 60 - index,
  title: `Lesson ${index + 1}`,
  videoPath: _mock.video(index),
  description: _mock.sentence(index),
  unLocked: [0, 1, 2].includes(index),
}));

export const _courses = [...Array(2)].map((_, index) => {
  const languages = ['Russian', 'Spanish', 'English'];

  const skills = _tags.slice(0, 5);

  const level =
    (index % 2 && 'Intermediate') ||
    (index % 4 && 'Expert') ||
    (index % 5 && 'All Levels') ||
    'Beginner';

  const learnList = [
    'Even for individuals without a lot of technical experience, hosted eCommerce systems are made to be simple to set up and operate.',
    'Given their scalability, hosted eCommerce solutions may develop along with your company as it grows.',
    'Robust security measures are offered by hosted eCommerce systems to safeguard the information of your clients and guarantee adherence to industry rules.',
    'Dedicated support teams are frequently included with hosted eCommerce systems to assist you with any problems or inquiries you might have.',
  ];

  return {
    id: _mock.id(index),
    level,
    skills,
    languages,
    learnList,
    resources: 12,
    totalHours: 100,
    lessons: LESSONS,
    totalQuizzes: 100,
    totalReviews: 3458,
    teachers: TEACHERS,
    totalStudents: 180000,
    createdAt: new Date(),
    category: _tags[index],
    slug: _mock.courseTitle(index),
    bestSeller: index === 2 || false,
    coverUrl: _mock.image.course(index),
    ratingNumber: _mock.number.rating(index),
    description: _mock.description(index),
    price: (index % 2 && 159.99) || 269.99,
    priceSale: (index === 2 && 89.99) || (index === 5 && 69.99) || 0,
    shareLinks: {
      facebook: `facebook/user-name`,
      instagram: `instagram/user-name`,
      linkedin: `linkedin/user-name`,
      twitter: `twitter/user-name`,
    },
  };
});

export const _courses1 = [...Array(2)].map((_, index) => {
  const languages = ['Russian', 'Spanish', 'English'];

  const skills = _tags.slice(0, 5);

  const level =
    (index % 2 && 'Intermediate') ||
    (index % 4 && 'Expert') ||
    (index % 5 && 'All Levels') ||
    'Beginner';

  const learnList = [
    'By offering a customized shopping experience to all types of customers, advanced eCommerce systems can raise conversion rates.',
    'The entire buying experience is improved by user-friendly design and templates, which guarantee a professional online presence.',
    'A seamless checkout process is ensured by reliable e-commerce capabilities and secure payment processing.',
    'Business operations are streamlined by effective pricing, inventory, order, and customer data management, as well as seamless connection with ERP systems.',
    'During peak trading, the solutions can withstand surges because to their infinitely scalable architecture.',
  ];

  return {
    id: _mock.id(index),
    level,
    skills,
    languages,
    learnList,
    resources: 12,
    totalHours: 100,
    lessons: LESSONS,
    totalQuizzes: 100,
    totalReviews: 3458,
    teachers: TEACHERS,
    totalStudents: 180000,
    createdAt: new Date(),
    category: _tags[index],
    slug: _mock.courseTitle(index),
    bestSeller: index === 2 || false,
    coverUrl: _mock.image.course(index),
    ratingNumber: _mock.number.rating(index),
    description: _mock.description(index),
    price: (index % 2 && 159.99) || 269.99,
    priceSale: (index === 2 && 89.99) || (index === 5 && 69.99) || 0,
    shareLinks: {
      facebook: `facebook/user-name`,
      instagram: `instagram/user-name`,
      linkedin: `linkedin/user-name`,
      twitter: `twitter/user-name`,
    },
  };
});
export const _coursesByCategories = [...Array(9)].map((_, index) => ({
  id: _mock.id(index),
  name: _tags[index],
  totalStudents: _mock.number.nativeM(index),
}));

export const _coreByCategories = [...Array(9)].map((_, index) => ({
  id: _mock.id(index),
  name: _Core[index],
  totalStudents: _mock.number.nativeM(index),
}));
