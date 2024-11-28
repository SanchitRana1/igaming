import { all } from "redux-saga/effects";
import sportbookNodeWatchers from "./saga/index";

export default function* rootSaga () {
  yield all([
    ...sportbookNodeWatchers.map((watcherFunc) => watcherFunc),
  ]);
}
