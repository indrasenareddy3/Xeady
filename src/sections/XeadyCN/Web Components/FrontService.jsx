import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { Container } from '@mui/material';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export default function FrontService({ teachers = [] }) {
  return (
    <Container>
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 3, md: 4 },
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            lg: 'repeat(2, 1fr)',
          },
        }}
      >
        {teachers.map((teacher) => (
          <TeacherItem key={teacher.id} teacher={teacher} />
        ))}
      </Box>
    </Container>
  );
}

FrontService.propTypes = {
  teachers: PropTypes.array,
};

// ----------------------------------------------------------------------

function TeacherItem({ teacher }) {
  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Stack direction="row" spacing={3}>
        <img alt="Images" src={teacher.avatarUrl} style={{ width: 60, height: 60 }} />
        {/* <SvgColor
          src={teacher.avatarUrl}
          color="info"
          sx={{
            width: "10%",
            height: "10%",

            bgcolor: 'primary.main',
          }}
        /> */}
        <Stack spacing={1} flexGrow={3}>
          <Stack spacing={2}>
            <Typography variant="h4">{teacher.name}</Typography>
            <Typography variant="body2" sx={{ fontSize: '19px' }}>
              {teacher.role}
            </Typography>
            <Typography variant="body3">
              <NavLink to="" sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}>
                {' '}
                {teacher.ratingNumber1}{' '}
              </NavLink>
              <NavLink to="" sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}>
                {' '}
                {teacher.ratingNumber2}{' '}
              </NavLink>
              <NavLink to="" sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}>
                {' '}
                {teacher.ratingNumber3}{' '}
              </NavLink>
              <NavLink to="" sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}>
                {' '}
                {teacher.ratingNumber4}{' '}
              </NavLink>
              <NavLink to="" sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}>
                {' '}
                {teacher.ratingNumber5}{' '}
              </NavLink>
              <NavLink to="" sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}>
                {' '}
                {teacher.ratingNumber6}{' '}
              </NavLink>
            </Typography>
            {/* <Button
              component={RouterLink}
              href={path}
              color="inherit"
              endIcon={<Iconify icon="carbon:chevron-right" />}
              sx={{ mt: 5 }}
            >
              More Details
            </Button> */}
          </Stack>

          {/* <Stack spacing={0.5} direction="row" alignItems="center">
            <Iconify icon="carbon:star-filled" sx={{ color: 'warning.main' }} />
            <Box sx={{ typography: 'h6' }}>
              {Number.isInteger(teacher.ratingNumber)
                ? `${teacher.ratingNumber}.0`
                : teacher.ratingNumber}
            </Box>

            {teacher.totalReviews && (
              <Link variant="body2" sx={{ color: 'text.secondary' }}>
                ({fShortenNumber(teacher.totalReviews)} reviews)
              </Link>
            )}
          </Stack> */}

          {/* <Stack
            direction="row"
            alignItems="center"
            sx={{ typography: 'body2', color: 'text.disabled' }}
          >
            <Iconify icon="carbon:events" sx={{ mr: 1 }} />
            <Box component="strong" sx={{ mr: 0.25 }}>
              {fShortenNumber(teacher.totalStudents)}
            </Box>
            Students
          </Stack> */}

          {/* <Stack
            direction="row"
            alignItems="center"
            sx={{ typography: 'body2', color: 'text.disabled' }}
          >
            <Iconify icon="carbon:notebook" sx={{ mr: 1 }} />
            <Box component="strong" sx={{ mr: 0.25 }}>
              {teacher.totalCourses}
            </Box>
            Lessons
          </Stack> */}
        </Stack>
      </Stack>
    </Paper>
  );
}

TeacherItem.propTypes = {
  teacher: PropTypes.shape({
    avatarUrl: PropTypes.string,
    name: PropTypes.string,
    role: PropTypes.string,
    totalCourses: PropTypes.number,
    ratingNumber1: PropTypes.number,
    ratingNumber2: PropTypes.number,
    ratingNumber3: PropTypes.number,
    ratingNumber4: PropTypes.number,
    ratingNumber5: PropTypes.number,
    ratingNumber6: PropTypes.number,
    totalReviews: PropTypes.number,
    totalStudents: PropTypes.number,
  }),
};
