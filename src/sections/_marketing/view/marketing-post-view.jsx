import Stack from '@mui/material/Stack';
// import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
// import Popover from '@mui/material/Popover';
// import Checkbox from '@mui/material/Checkbox';
// import MenuItem from '@mui/material/MenuItem';
import { useLocation } from 'react-router-dom';

import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

// import { fDate } from 'src/utils/format-time';

import { _mock, _tags, _categories, _marketingPosts } from 'src/_mock';

import Image from 'src/components/image';
import Markdown from 'src/components/markdown';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import PostSidebar from 'src/sections/blog/common/post-sidebar';

import PostSocialsShare from '../../blog/common/post-socials-share';

// ----------------------------------------------------------------------

export default function MarketingPostView() {
  const { description, heroUrl, content } = _marketingPosts[0];

  // const [favorite, setFavorite] = useState(favorited);
  const location = useLocation();
  const userid = location.state?.id;
  let title;
  if (userid === 1) {
    title = 'Ten Innovations to Watch in Software Testing in the Future';
  } else if (userid === 2) {
    title = 'A Comprehensive Guide to PHP Application Security';
  } else if (userid === 3) {
    title = 'A Comparative Study of Python Web Frameworks: Django, Flask, and FastAPI';
  } else if (userid === 4) {
    title = 'How to Select the Appropriate API Development Firm';
  } else if (userid === 5) {
    title = 'AI in E-Commerce: Creating a Future for Customer Interaction';
  } else if (userid === 6) {
    title = 'Next Generation of API Development: Transitioning from REST to GraphQL and gRPC';
  } else if (userid === 7) {
    title = "Ten Essential Node.js Packages for Today's Development Requirements";
  } else {
    title = 'How Can You Convert Your Magento 1 to Magento 2 E-Commerce Store?';
  }
  // const [open, setOpen] = useState(null);

  // const handleOpen = useCallback((event) => {
  //   setOpen(event.currentTarget);
  // }, []);

  // const handleClose = useCallback(() => {
  //   setOpen(null);
  // }, []);

  // const handleChangeFavorite = useCallback((event) => {
  //   setFavorite(event.target.checked);
  // }, []);

  return (
    <>
      <Image alt="hero" src={heroUrl} ratio="21/9" />

      <Container>
        <CustomBreadcrumbs
          sx={{ my: 3 }}
          links={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: paths.marketing.posts },
            { name: title },
          ]}
        />
      </Container>

      <Divider />

      <Container>
        <Grid container spacing={8} justifyContent={{ md: 'center' }}>
          <Grid xs={12} md={8}>
            <Stack
              spacing={3}
              sx={{
                textAlign: 'center',
                pt: { xs: 5, md: 10 },
                pb: 5,
              }}
            >
              {/* <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                {duration}
              </Typography> */}

              <Typography variant="h2" component="h1">
                {title}
              </Typography>

              <Typography variant="h5">{description}</Typography>
            </Stack>

            <Divider />
            {/* <Stack direction="row" justifyContent="space-between" spacing={1.5} sx={{ py: 3 }}>
              <Avatar src={author.avatarUrl} sx={{ width: 48, height: 48 }} />

              <Stack spacing={0.5} flexGrow={1}>
                <Typography variant="subtitle2">{author.name}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {fDate(createdAt, 'dd/MM/yyyy p')}
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="center">
                <IconButton onClick={handleOpen} color={open ? 'primary' : 'default'}>
                  <Iconify icon="carbon:share" />
                </IconButton>

                <Checkbox
                  color="error"
                  checked={favorite}
                  onChange={handleChangeFavorite}
                  icon={<Iconify icon="carbon:favorite" />}
                  checkedIcon={<Iconify icon="carbon:favorite-filled" />}
                />
              </Stack>
            </Stack> */}

            <Divider sx={{ mb: 6 }} />

            <Markdown content={content} firstLetter />

            {/* {tags.length && <PostTags tags={tags} />} */}

            <PostSocialsShare />

            <Divider sx={{ mt: 8 }} />
            {/* 
            <PostAuthor author={author} /> */}
          </Grid>

          <Grid xs={12} md={4}>
            <PostSidebar
              popularTags={_tags}
              categories={_categories}
              recentPosts={{ list: _marketingPosts.slice(-4) }}
              advertisement={{
                title: 'Explore Our Case Studies For Inspiring Success Stories',
                description: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit.',
                imageUrl: _mock.image.marketing(9),
                path: '',
              }}
            />
          </Grid>
        </Grid>
      </Container>

      <Divider />
      {/* 
      <BlogMarketingLatestPosts posts={_marketingPosts.slice(0, 4)} />

      <MarketingLandingFreeSEO /> */}

      {/* <MarketingNewsletter /> */}

      {/* 
      <Popover
        open={!!open}
        onClose={handleClose}
        anchorEl={open}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        transformOrigin={{ vertical: 'top', horizontal: 'center' }}
        slotProps={{
          paper: {
            sx: { width: 220 },
          },
        }}
      >
        {_socials.map((social) => (
          <MenuItem key={social.value} onClick={handleClose}>
            <Iconify icon={social.icon} width={24} sx={{ mr: 1, color: social.color }} />
            Share via {social.label}
          </MenuItem>
        ))}
      </Popover> */}
    </>
  );
}
