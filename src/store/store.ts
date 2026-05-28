import { legacy_createStore as createStore, combineReducers } from "redux";
import { loadState, saveState } from "./localStorage";

import { todoReducer } from "./reducer";

const rootReducer = combineReducers({
  todo: todoReducer,
});
const peresisedState = loadState();
export const store = createStore(rootReducer, peresisedState);

store.subscribe(() => {
  saveState(store.getState());
});
export type RootState = ReturnType<typeof rootReducer>;

export default store;
