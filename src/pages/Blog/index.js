import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { isMobile } from 'react-device-detect';

import { useNavigate, useLocation } from 'react-router-dom';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { Grid, Typography, Button, CircularProgress } from '@mui/material';
// import parse from 'html-react-parser';
import Loader from 'components/ui-kit/Loader/index';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import useStyles from "./blog.style"
import { getBlogBySlugStart, getblogStart } from '../../redux-saga/redux/blog/index';

const Blog = () => {
  const { pathname } = useLocation()
  const classes = useStyles()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [page, setPage] = useState(1);
  //   const [loadMoreClicked, setLoadMoreClicked] = useState(false)

  const { blogData, blogloading, blogloadMoreLoading } = useSelector((state) => state.sportbook.blog);



  useEffect(() => {
    window.scrollTo(0, 0)
    dispatch(getblogStart({
      pageNo: page,
      limit: isMobile ? 3 : 6
    }))
  }, [])


  const fetchMore = () => {
    setPage(page + 1);
    dispatch(
      getblogStart({
        limit: isMobile ? 3 : 6,
        pageNo: page + 1,
        blogLoadMore: true
      })
    );
  };


  const returnRedirectLink = useCallback((blogDataNew) => {
    if (pathname) {
      if (pathname.includes('casino')) {
        return `/casino/blog/${blogDataNew?.slug}`
      }

      if (pathname.includes('sports')) {
        return `/sports/blog/${blogDataNew?.slug}`
      }
    }
    return `/blog/${blogDataNew?.slug}`
  }, [pathname])

  return (
    <Grid>

      <Grid className={classes.HeadingWrap}>
        <h1 className={classes.heading}><AssignmentIcon fontSize='large'/> <Typography variant="h4">Blog</Typography></h1>
        <img src="images/group-banner-article.png" alt="" />
      </Grid>
      {!blogloading ?
        <>
          <Grid className={classes.cardsWrapper}>
            {blogData?.rows?.map((data) => {
              const redirectLink = returnRedirectLink(data)
              // console.log("REDOR", redirectLink)
              return (
                <Grid className={classes.cardContainer} onClick={() => {
                  navigate(redirectLink)
                  dispatch(getBlogBySlugStart({ "slug": data?.slug }))
                }}>
                  <Grid className={classes.imageWrap}>
                    <img src={data?.imageUrl} alt='BlogImage' />
                  </Grid>
                  <Grid style={{ maxWidth: "100%", textAlign: "center" }}>
                    <h5>{data?.name}</h5>
                    <Typography className={classes.contentWrap}>
                      {data?.description}
                    </Typography>
                    {/* {data?.content?.length > maxLength && (
                        <Button onClick={() => {navigate(`/blog/${data?.slug}`)
                        dispatch(getBlogBySlugStart({"slug":data?.slug}))
                    }}>Read more</Button>
                    )} */}
                  </Grid>
                </Grid>
              )
            })}
          </Grid>
          <Grid className={classes.buttonLoadMoreWrap}>
            {blogData?.rows?.length > 0 &&
              blogData?.count > blogData?.rows?.length &&
              <Button onClick={() => {
                if (blogData?.rows?.length < blogData?.count) {
                  fetchMore()
                }
              }}>
                {blogloadMoreLoading ? <CircularProgress size="30px" thickness={3} /> : "Load More"}
              </Button>
            }
          </Grid>


          {blogData?.rows?.length === 0 &&
            <Grid className={classes.noBlogs}>
              <Typography>No Blogs Available</Typography>
            </Grid>
          }

        </> :
        <Grid textAlign="center">
          <Loader variant={LOADER_HANDLER_TYPES.content} />
        </Grid>}
    </Grid>

  )
}

export default Blog
