import { combineReducers } from "redux";

import { CLEAR_STATE } from "../actions/types";
import libraryReducer from "./libraryReducer";
import playerReducer from "./playerReducer";
import searchReducer from "./searchReducer";
import userReducer from "./userReducer";
import { combineReducers } from "redux";
import userReducer from "./userReducer";
import spotifyReducer from "./spotifyReducer";
import searchReducer from "./searchReducer";
import playerReducer from "./playerReducer";
import libraryReducer from "./libraryReducer";

const rootReducer = combineReducers({
  user: userReducer,
  spotify: spotifyReducer,
  search: searchReducer,
  player: playerReducer,
  library: libraryReducer
});

export default rootReducer;


const appReducer = combineReducers({
  library: libraryReducer,
  search: searchReducer,
  player: playerReducer,
  user: userReducer
});

const masterReducer = (state, action) => {
  if (action.type === CLEAR_STATE) {
    state = undefined;
  }

  return appReducer(state, action);
};

export default masterReducer;
