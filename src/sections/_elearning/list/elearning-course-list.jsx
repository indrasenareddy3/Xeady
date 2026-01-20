import Stack from '@mui/material/Stack';

import ElearningCourseItem from './elearning-course-item';

// ----------------------------------------------------------------------

export default function ElearningCourseList() {
  return (
    <>
      <Stack spacing={4} direction="column">
        <ElearningCourseItem />
      </Stack>

      {/* <Pagination
        count={10}
        color="primary"
        sx={{
          my: 10,
          [`& .${paginationClasses.ul}`]: {
            justifyContent: 'center',
          },
        }}
      /> */}
    </>
  );
}
