import React, { useEffect } from 'react';
import { Box, Grid, SvgIcon, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCmsListStart } from '../../../../redux-saga/cms/cms.redux';

const Cms = () => {
  const dispatch = useDispatch();
  const allCms = useSelector((state) => state.cms.allCms);

  useEffect(() => {
    dispatch(getCmsListStart());
  }, [ dispatch ]);

  return (
    <Grid item className="links-column">
      <Box className="footer-link-wrap">
        <Grid container spacing={1.5} justifyContent="space-between">
          {allCms.length
            ? allCms.map((cmsItem) => (
                <Grid key={cmsItem?.cmsCategoryId} item lg={3} md={3} sm={3} xs={6}>
                  <Typography variant="h5" className="heading-text">
                    {cmsItem?.categoryName?.en}
                  </Typography>
                  <Box className="footer-link-box">
                    {cmsItem?.pages.map((page) => (
                      <Link
                        key={page?.pageId}
                        target={page?.isLink ? '_blank' : '_self'}
                        to={page?.isLink ? page?.hyperlink : `/information/${ page?.title?.en }/${ page?.pageId }`}
                        className="link-item"
                      >
                        {page?.iconUrl ? (
                          <SvgIcon component="div">
                            <img src={page?.iconUrl} alt="" />
                          </SvgIcon>
                        ) : null}
                        <Typography variant="h6">{page?.title?.en || ''}</Typography>
                      </Link>
                    ))}
                  </Box>
                </Grid>
              ))
            : null}
        </Grid>
      </Box>
    </Grid>
  );
};

export default Cms;
