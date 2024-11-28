/* eslint-disable no-nested-ternary */
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Grid, Typography, CircularProgress } from '@mui/material';
import parse from 'html-react-parser';
import NotFoundComponent from 'components/layout/404/index';
import useStyles from "./blog.style"
import { getBlogBySlugStart } from '../../redux-saga/redux/blog';



const BlogContent = () => {
  const { slug } = useParams();

  const dispatch = useDispatch()

  const { blogBySlugData, blogBySlugLoading } = useSelector((state) => state.sportbook.blog);



  const classes = useStyles()
  useEffect(() => {
    window.scrollTo(0, 0)
    if (slug && slug !== 'undefined') {
      dispatch(getBlogBySlugStart({ slug }))
    }
  }, [])





  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };



  return (
    <Grid className={classes.blogContentWrapper}>
      {!blogBySlugLoading ?
        blogBySlugData?.content ?
          <Grid className={classes.blogcardContainer}>
            <Grid className={classes.blogimageWrap}>
              <img src={blogBySlugData?.imageUrl} alt='BlogImage' />
            </Grid>
            <Grid  >
              <h5>{blogBySlugData?.name}</h5>
              <Typography className={classes.blogDate}>
                {formatDate(blogBySlugData.createdAt)}
              </Typography>

              <Grid className={classes.dataContentWrap}>
                {parse(blogBySlugData?.content)}
              </Grid>
            </Grid>
          </Grid> : <NotFoundComponent /> :
        <Grid className={classes.circularPrgsrwrpper}><CircularProgress /></Grid>}
    </Grid>
  )


}

export default BlogContent
