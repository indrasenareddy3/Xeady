import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

import { Box, Stack, Paper, Container, Typography } from '@mui/material';

import SvgColor from 'src/components/svg-color';

// ----------------------------------------------------------------------

export default function ElearningCourseDetailsTeachersInfo({ teachers = [] }) {
  return (
    <Container>
      <Stack sx={{ textAlign: 'center' }}>
        <Typography variant="h2" sx={{ mb: 5, marginTop: '5rem' }}>
          Effective Software Development Services for Increased Production, Lower Costs, and Better
          Outcomes
        </Typography>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 3, md: 4 },
          gridTemplateColumns: { xs: 'repeat(1, 1fr)', lg: 'repeat(2, 1fr)' },
        }}
      >
        {teachers.map((teacher) => (
          <TeacherItem key={teacher.id} teacher={teacher} />
        ))}
      </Box>
    </Container>
  );
}

ElearningCourseDetailsTeachersInfo.propTypes = {
  teachers: PropTypes.array,
};

// ----------------------------------------------------------------------

function TeacherItem({ teacher }) {
  const links = [
    { to: '/WebApplicationDevelopment', text: teacher.ratingNumber1 },
    { to: '/CustomSoftwareDevelopment', text: teacher.ratingNumber2 },
    { to: '/DevOpsConsulting', text: teacher.ratingNumber3 },
    { to: '/MobileAppDevelopment', text: teacher.ratingNumber4 },
    { to: '/DigitalTransformation', text: teacher.ratingNumber5 },
    { to: '/ProductEngineering', text: teacher.ratingNumber6 },
    { to: '/HomeLanding/Block', text: teacher.ratingNumber7 },
    { to: '/UIDesign', text: teacher.ratingNumber8 },
    { to: '/Testing&QA', text: teacher.ratingNumber10 },
  ];

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Stack direction="row" spacing={3} >
      
        <SvgColor
          src={teacher.avatarUrl}
          sx={{
            width: '10rem',
            height: '10rem',
            bgcolor: 'primary.main',
            marginTop: '-55px',
          }}
        />
        <Stack spacing={2} >
          <Typography variant="h4">{teacher.name}</Typography>
          <Typography variant="body2" sx={{ fontSize: '18px' }}>
            {teacher.role}
          </Typography>

          <Box>
            {links.map((link, index) => (
              <NavLink
                key={index}
                to={link.to}
                style={{
                  color: 'black',
                  cursor: 'pointer',
                  fontSize: '17px',
                  textDecoration: 'none',
                  
                }}
              >
                <b>{link.text}</b>
              </NavLink>
            ))}
          </Box>
        </Stack>
      </Stack>
    </Paper>
  );
}

TeacherItem.propTypes = {
  teacher: PropTypes.shape({
    id: PropTypes.number,
    avatarUrl: PropTypes.string,
    name: PropTypes.string,
    role: PropTypes.string,
    ratingNumber1: PropTypes.string,
    ratingNumber2: PropTypes.string,
    ratingNumber3: PropTypes.string,
    ratingNumber4: PropTypes.string,
    ratingNumber5: PropTypes.string,
    ratingNumber6: PropTypes.string,
    ratingNumber7: PropTypes.string,
    ratingNumber8: PropTypes.string,
    ratingNumber9: PropTypes.string,
    ratingNumber10: PropTypes.string,
  }),
};
