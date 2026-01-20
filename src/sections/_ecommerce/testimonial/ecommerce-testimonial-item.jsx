import PropTypes from 'prop-types';
import { Link as RouterLink } from 'react-router-dom'; // Import the Link component from React Router
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Image from 'src/components/image'; // Assuming you have an Image component

// TestimonialItem Component
export default function TestimonialItem({ testimonial, sx, ...other }) {
  return (
    <Stack
      spacing={1}
      sx={{
        p: 3,
        borderRadius: 2,
        bgcolor: 'background.neutral',
        ...sx,
        alignItems: 'center',
      }}
      {...other}
    >
      {/* Replace Rating with Image and make it clickable */}
      <RouterLink to={testimonial.path} style={{ textDecoration: 'none' }}>
        <Image src={testimonial.ratingImage} alt="Rating" sx={{ width: 54, height: 54 }} />
      </RouterLink>

      {/* Make the name clickable */}
      <RouterLink to={testimonial.path} style={{ textDecoration: 'none' }}>
        <Typography variant="h4" sx={{ color: 'text.primary' }}>
          {testimonial.name}
        </Typography>
      </RouterLink>

      <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '17px' }}>
        {testimonial.review}
      </Typography>
    </Stack>
  );
}

TestimonialItem.propTypes = {
  sx: PropTypes.object,
  testimonial: PropTypes.shape({
    name: PropTypes.string,
    review: PropTypes.string,
    ratingImage: PropTypes.string, // Replace ratingNumber with ratingImage
    path: PropTypes.string.isRequired, // Ensure there's a path property for navigation
  }),
};
