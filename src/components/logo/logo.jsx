import PropTypes from 'prop-types';
import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
// @mui
import { useTheme } from '@mui/material/styles';

// routes
import { RouterLink } from 'src/routes/components';

// ----------------------------------------------------------------------

const Logo = forwardRef(({ disabledLink = false, sx, ...other }, ref) => {
  const theme = useTheme();

  const PRIMARY_MAIN = theme.palette.primary.main;

  const PRIMARY_DARK = theme.palette.primary.dark;

  const logo = (
    <Box
      ref={ref}
      component="div"
      sx={{
        width: 175,
        height: 42,
        display: 'inline-flex',
        ...sx,
      }}
      {...other}
    >
      <svg
        width="278"
        height="107"
        viewBox="0 0 278 107"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="15.4702"
          y="2.71277"
          width="74"
          height="22"
          rx="11"
          transform="rotate(42.1832 15.4702 2.71277)"
          fill="#5E5E5E"
        />
        <path
          d="M98.3271 7.66004C102.687 11.8906 102.792 18.8546 98.5617 23.2146L73.2882 49.2618L57.4991 33.9418L82.7725 7.89456C87.0031 3.53452 93.9671 3.42953 98.3271 7.66004V7.66004Z"
          fill="#F48512"
        />
        <path
          d="M101.891 96.15C97.8184 100.658 90.8625 101.011 86.3544 96.9391L59.2038 72.413L73.951 56.0876L101.102 80.6137C105.61 84.686 105.963 91.6419 101.891 96.15V96.15Z"
          fill="#F8B30A"
        />
        <rect
          x="1"
          y="91.3259"
          width="74"
          height="22"
          rx="11"
          transform="rotate(-45 1 91.3259)"
          fill="#5E5E5E"
        />
        <path
          d="M242 28L247 29L249 31L250 57L251 61L254 62H261L265 58L266 55L267 31L270 28L276 29L278 32V76L273 84L266 90L262 91H253L244 87L239 81V75L241 73H247L250 76V78L254 79H261L265 75L266 73L262 74H253L245 70L240 64L238 59V31L242 28Z"
          fill="#5B5B5B"
        />
        <path
          d="M226 12L233 13L234 15V57L231 64L226 70L218 74L208 75L199 72L191 65L188 59L187 49L190 40L197 32L203 29L208 28H215L222 30L223 16L226 12ZM207 39L201 43L198 48V55L202 61L206 64H215L220 61L223 56V47L217 40L214 39H207Z"
          fill="#5E5E5E"
        />
        <path
          d="M109 28H116L124 31L132 38L134 41V47L130 50L105 61L107 63H116L122 59L126 53L131 52L135 56L134 62L127 70L120 74L116 75H109L100 72L94 67L89 57V46L94 36L102 30L109 28ZM109 39L104 42L100 47L101 51L119 43V40L117 39H109Z"
          fill="#5E5E5E"
        />
        <path
          d="M158 28L169 29L177 34L182 40L184 44L185 50V71L181 75L176 74L173 72L165 75H158L149 72L142 66L139 61L138 57V46L141 39L147 32L153 29L158 28ZM157 39L151 43L148 52L151 60L157 64H165L171 60L174 54L173 46L169 41L165 39H157Z"
          fill="#5E5E5E"
        />
      </svg>
    </Box>
  );

  if (disabledLink) {
    return logo;
  }

  return (
    <Link component={RouterLink} href="/" sx={{ display: 'contents' }}>
      {logo}
    </Link>
  );
});

Logo.propTypes = {
  disabledLink: PropTypes.bool,
  sx: PropTypes.object,
};

export default Logo;
