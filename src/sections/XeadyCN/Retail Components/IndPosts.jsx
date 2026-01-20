import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import { Stack, Typography } from '@mui/material';

// import Image from 'src/components/image';
import Carousel, { useCarousel, CarouselDots, CarouselArrows } from 'src/components/carousel';

import IndPostsItem from './IndPostsItem';


// ----------------------------------------------------------------------

export default function IndPosts({ posts }) {
    const theme = useTheme();

    const carousel = useCarousel({
        slidesToShow: 1,
        slidesToScroll: 1,
        adaptiveHeight: true,
        ...CarouselDots({
            rounded: true,
            sx: { mt: 5 },
        }),
    });

    return (
        <Box
            sx={{
                py: 10,
                pt: { md: 15 },
                position: 'relative',
                '& .slick-list': {
                    borderRadius: 2,
                },
            }}
        >
            <Container sx={{ position: 'relative', zIndex: 9, marginTop: "-2rem" }}>
                <Stack spacing={2} sx={{ textAlign: "center", marginBottom: "4rem", marginTop: "-6rem" }}>
                    <Typography variant='h2'>
                        Our Success Stories
                    </Typography>
                    <Typography variant='body' sx={{ fontSize: "19px", fontFamily: "sans-serif", color: "text.secondary" }}>
                        Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.
                        Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
                    </Typography>
                </Stack>
                <CarouselArrows
                    onNext={carousel.onNext}
                    onPrev={carousel.onPrev}
                    leftButtonProps={{
                        sx: {
                            mt: -8,
                            left: 2,
                            opacity: 1,
                            color: 'common.white',
                            bgcolor: 'primary.main',
                            '&:hover': { bgcolor: 'primary.main' },
                        },
                    }}
                    rightButtonProps={{
                        sx: {
                            mt: -8,
                            right: 2,
                            opacity: 1,
                            color: 'common.white',
                            bgcolor: 'primary.main',
                            '&:hover': { bgcolor: 'primary.main' },
                        },
                    }}
                >
                    <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
                        {posts.map((post) => (
                            <IndPostsItem key={post.id} post={post} />
                        ))}
                    </Carousel>
                </CarouselArrows>
            </Container>

            {/* {posts.map(
        (post, index) =>
          carousel.currentIndex === index && (
            <Image
              key={post.id}
              alt="post cover"
              src={post.coverUrl}
              overlay={`linear-gradient(to bottom, ${alpha(theme.palette.common.black, 0)} 0%, ${theme.palette.common.black
                } 75%)`}
              sx={{ position: 'absolute', top: 0, width: 1, height: 1 }}
            />
          )
      )} */}
        </Box>
    );
}

IndPosts.propTypes = {
    posts: PropTypes.array,
};
