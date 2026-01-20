import * as Yup from 'yup';
import { useState } from 'react';
import emailjs from 'emailjs-com';
import PropTypes from 'prop-types';
import { yupResolver } from '@hookform/resolvers/yup';
import { CloseIcon } from 'yet-another-react-lightbox';
import { useForm, Controller, useFormContext } from 'react-hook-form';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { inputBaseClasses } from '@mui/material/InputBase';
import { inputLabelClasses } from '@mui/material/InputLabel';
import { alpha, styled, useTheme } from '@mui/material/styles';
import { Snackbar, IconButton, SnackbarContent } from '@mui/material';

import { bgGradient } from 'src/theme/css';

import Iconify from 'src/components/iconify';
import FormProvider from 'src/components/hook-form';

const StyledInput = styled((props) => <TextField fullWidth {...props} />)(({ theme }) => ({
  [`& .${inputBaseClasses.input}`]: {
    color: theme.palette.common.white,
  },
  [`& .${inputLabelClasses.root}.${inputLabelClasses.shrink}`]: {
    color: theme.palette.grey[500],
    [`&.${inputLabelClasses.focused}`]: {
      color: theme.palette.grey[500],
    },
  },
}));

StyledInput.propTypes = {
  theme: PropTypes.shape({
    palette: PropTypes.shape({
      common: PropTypes.shape({
        white: PropTypes.string,
      }),
      grey: PropTypes.string,
    }),
  }),
};

const RHFStyledInput = ({ name, label, ...other }) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <StyledInput
          {...field}
          label={label}
          error={!!error}
          helperText={error?.message}
          {...other}
        />
      )}
    />
  );
};

RHFStyledInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string,
};

export default function MarketingLandingFreeSEO() {
  const theme = useTheme();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  const ContactFormSchema = Yup.object().shape({
    firstName: Yup.string().required('First Name is required'),
    lastName: Yup.string().required('Last Name is required'),
    email: Yup.string().required('Email is required').email('Enter a valid email'),
    phoneNumber: Yup.string().required('Phone Number is required'),
    message: Yup.string().required('Message is required'),
  });

  const defaultValues = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    message: '',
  };

  const methods = useForm({
    resolver: yupResolver(ContactFormSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async (data) => {
    try {
      const templateParams = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        message: data.message,
      };

      const serviceId = 'service_8z0frcm'; // Replace with your EmailJS service ID
      const templateId = 'template_tpawbie'; // Replace with your EmailJS template ID
      const publicKey = '--YxoEdljlpYuG_qt'; // Replace with your EmailJS public key

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      reset();
      setSnackbarSeverity('success');
      setSnackbarMessage('Your message has been sent successfully!');
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarSeverity('error');
      setSnackbarMessage('Error sending the message. Please try again!');
      setSnackbarOpen(true);
      console.error('Email sending error:', error);
    }
  });

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box
      sx={{
        ...bgGradient({
          color: alpha(theme.palette.grey[900], 0),
          imgUrl: '/assets/images/marketing/marketing_get_free_seo.jpg',
        }),
        overflow: 'hidden',
        py: { xs: 10, md: 15 },
      }}
    >
      <Container>
        <Grid
          container
          spacing={{
            xs: 5,
            md: 3,
          }}
          justifyContent="space-between"
        >
          <Grid xs={12} md={5}>
            <Typography
              variant="h1"
              component="h2"
              sx={{
                color: 'primary.main',
                mb: { xs: 3, md: 8 },
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              We&apos;d Love To Hear From You
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent={{ xs: 'center', md: 'flex-start' }}
              sx={{ color: 'common.white', mb: 2 }}
            >
              <Iconify icon="carbon:email" width={24} sx={{ mr: 2 }} />
              <Link color="inherit" href="info@xeady.com">
                info@xeady.com
              </Link>
            </Stack>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent={{ xs: 'center', md: 'flex-start' }}
              sx={{ color: 'common.white' }}
            >
              <Iconify icon="carbon:location" width={24} sx={{ mr: 2 }} />
              304 S.Jones Blvd, #4449, Las Vegas, NV 89107.
            </Stack>
          </Grid>

          <Grid xs={12} md={5}>
            <FormProvider methods={methods} onSubmit={onSubmit}>
              <Stack spacing={2.5} alignItems="flex-start">
                <Stack
                  spacing={{ xs: 2.5, md: 2 }}
                  direction={{ xs: 'column', md: 'row' }}
                  sx={{ width: 1 }}
                >
                  <RHFStyledInput name="firstName" label="First Name" />
                  <RHFStyledInput name="lastName" label="Last Name" />
                </Stack>

                <RHFStyledInput name="email" label="Email" />
                <RHFStyledInput name="phoneNumber" label="Phone Number" />
                <RHFStyledInput name="message" label="Message" multiline rows={4} />
              </Stack>

              <LoadingButton
                size="large"
                color="primary"
                type="submit"
                variant="contained"
                loading={isSubmitting}
                sx={{ mt: 3 }}
              >
                Send Request
              </LoadingButton>
            </FormProvider>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={handleCloseSnackbar}
      >
        <SnackbarContent
          style={{
            backgroundColor: snackbarSeverity === 'error' ? '#f44336' : '#4caf50',
            display: 'flex',
            alignItems: 'center',
          }}
          message={<span style={{ display: 'flex', alignItems: 'center' }}>{snackbarMessage}</span>}
          action={
            <IconButton size="small" color="inherit" onClick={handleCloseSnackbar}>
              <CloseIcon fontSize="small" />
            </IconButton>
          }
        />
      </Snackbar>
    </Box>
  );
}
