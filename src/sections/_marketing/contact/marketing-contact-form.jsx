import * as Yup from 'yup';
import { useState } from 'react';
import emailjs from 'emailjs-com';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { CloseIcon } from 'yet-another-react-lightbox';

import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';
import { Snackbar, IconButton, SnackbarContent } from '@mui/material';

import FormProvider, { RHFTextField } from 'src/components/hook-form';

// ----------------------------------------------------------------------

export default function MarketingContactForm() {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  const MarketingContactSchema = Yup.object().shape({
    firstName: Yup.string().required('First Name is required'),
    lastName: Yup.string().required('Last Name is required'),
    email: Yup.string().required('Email is required').email('That is not an email'),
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
    resolver: yupResolver(MarketingContactSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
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

      const serviceId = 'service_8z0frcm';
      const templateId = 'template_tpawbie';
      const publicKey = '--YxoEdljlpYuG_qt';

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      reset();
      setSnackbarSeverity('success');
      setSnackbarMessage('Request successfully sent!');
      setSnackbarOpen(true);
      console.log('Request successfully sent!', data);
    } catch (error) {
      setSnackbarSeverity('error');
      setSnackbarMessage('Error sending request, Please try again!');
      setSnackbarOpen(true);
    }
  });

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Stack spacing={2.5} alignItems="flex-start">
          <Stack
            spacing={{ xs: 2.5, md: 2 }}
            direction={{ xs: 'column', md: 'row' }}
            sx={{ width: 1 }}
          >
            <RHFTextField name="firstName" label="First Name" />
            <RHFTextField name="lastName" label="Last Name" />
          </Stack>

          <RHFTextField name="email" label="Email" />
          <RHFTextField name="phoneNumber" label="Phone number" />
          <RHFTextField name="message" label="Message" multiline rows={4} />
        </Stack>

        <LoadingButton
          size="large"
          color="inherit"
          type="submit"
          variant="contained"
          loading={isSubmitting}
          sx={{ mt: 3 }}
        >
          Send Request
        </LoadingButton>
      </FormProvider>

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
    </>
  );
}
