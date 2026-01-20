import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { Container } from '@mui/material';
import Typography from '@mui/material/Typography';

// import { fShortenNumber } from 'src/utils/format-number';

// import Iconify from 'src/components/iconify';
// import { Button } from '@mui/material';
// import { RouterLink } from 'src/routes/components';
// import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export default function EcommerceCards({ teachers = [] }) {
  return (
    <Container>
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              lg: 'repeat(3, 1fr)',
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
EcommerceCards.propTypes = {
  teachers: PropTypes.array,
};

// ----------------------------------------------------------------------

function TeacherItem({ teacher }) {
  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Stack direction="row" spacing={3} >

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
            <Typography variant="body2" sx={{ fontSize: "18px" }}>
              {teacher.role}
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
    ratingNumber7: PropTypes.number,
    ratingNumber8: PropTypes.number,
    ratingNumber9: PropTypes.number,
    ratingNumber10: PropTypes.number,
    ratingNumber11: PropTypes.number,
    ratingNumber12: PropTypes.number,
    ratingNumber13: PropTypes.number,
    totalReviews: PropTypes.number,
    totalStudents: PropTypes.number,
  }),
};
