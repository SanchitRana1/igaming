import { put, takeEvery, call } from "redux-saga/effects";
// eslint-disable-next-line import/no-cycle
import blogService from "../../services/blog/index";
import { getBlogBySlugFailure, getBlogBySlugStart, getBlogBySlugSuccess, getBlogFailure, getblogStart, getBlogSuccess } from "../../redux/blog/index";
import { showErrorMessage } from "../../redux/toast/index";

function* getBlogWorker (action) {
  try {
    const response = yield call(blogService.getBlog, action?.payload)
    const { data, error } = response
    if (data) {
      if (action.payload.blogLoadMore) {
        yield put(getBlogSuccess({ ...data, blogLoadMore: true }))
      } else {
        yield put(getBlogSuccess(data))
      }
    }
    if (error) {
      yield put(getBlogFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getBlogFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}

function* getBlogBySlugWorker (action) {
  try {
    const response = yield call(blogService.getBlogBySlug, action?.payload)
    const { data, error } = response
    if (data) {
      yield put(getBlogBySlugSuccess(data))
    }
    if (error) {
      yield put(getBlogBySlugFailure(error))
      yield put(showErrorMessage({ msg: error }));
    }
  }
  catch (error) {
    yield put(getBlogBySlugFailure(error))
    yield put(showErrorMessage({ msg: error }));
  }
}

function* BlogWatcher () {
  yield takeEvery(getblogStart.type, getBlogWorker);
  yield takeEvery(getBlogBySlugStart.type, getBlogBySlugWorker);
}

export default BlogWatcher;
