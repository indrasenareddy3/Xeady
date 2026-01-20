import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { Container } from '@mui/material';
import Typography from '@mui/material/Typography';

import SvgColor from 'src/components/svg-color';

// import { fShortenNumber } from 'src/utils/format-number';

// import Iconify from 'src/components/iconify';
// import { Button } from '@mui/material';
// import { RouterLink } from 'src/routes/components';
// import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export default function WebServices({ teachers = [] }) {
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

WebServices.propTypes = {
  teachers: PropTypes.array,
};

// ----------------------------------------------------------------------

function TeacherItem({ teacher }) {
  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Stack direction="row" spacing={3}>
        <SvgColor
          src={teacher.avatarUrl}
          sx={{
            width: '12rem',
            height: '12rem',
            bgcolor: 'primary.main',
            marginTop: '-55px',
          }}
        />

        <Stack spacing={1} flexGrow={3}>
          <Stack spacing={2}>
            <Typography variant="h4">{teacher.name}</Typography>
            <Typography variant="body2" sx={{ fontSize: '18px' }}>
              {teacher.role}
            </Typography>
            <Typography variant="body3">
              <NavLink
                to="/HomeLanding/Cus"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                {' '}
                <b>{teacher.ratingNumber1}</b>
              </NavLink>
              <NavLink
                to=""
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                {' '}
                <b>{teacher.ratingNumber2}</b>{' '}
              </NavLink>
              <NavLink
                to=""
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber3}</b>{' '}
              </NavLink>
              <NavLink
                to="/HomeLanding/Design"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                {' '}
                <b>{teacher.ratingNumber4} </b>
              </NavLink>
              <NavLink
                to="/HomeLanding/API"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber5}</b>{' '}
              </NavLink>
              <NavLink
                to="/HomeLanding/Ecommerce"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber6} </b>
              </NavLink>
              <NavLink
                to=""
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber7} </b>
              </NavLink>
              <NavLink
                to=""
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber8} </b>
              </NavLink>
              <NavLink
                to="/HomeLanding/Frontend"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber9} </b>
              </NavLink>
              <NavLink
                to="/HomeLanding/Back"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber10} </b>{' '}
              </NavLink>
              <NavLink
                to="/HomeLanding/Dev"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber11} </b>{' '}
              </NavLink>
              <NavLink
                to="/HomeLanding/Test"
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber12} </b>{' '}
              </NavLink>
              <NavLink
                to=""
                sx={{ color: 'black', cursor: 'pointer', fontSize: '19px' }}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  textDecoration: 'None',
                  transition: 'primary 0.3s',
                }}
              >
                <b> {teacher.ratingNumber13}</b>{' '}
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
