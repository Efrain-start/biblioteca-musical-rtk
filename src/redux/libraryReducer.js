import { ADD_SONG, REMOVE_SONG } from "./libraryActions";

const initialState = [];

export const libraryReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_SONG:
      const exists = state.some((song) => song.id === action.payload.id);
      if (exists) return state;
      return [...state, action.payload];

    case REMOVE_SONG:
      return state.filter((song) => song.id !== action.payload);

    default:
      return state;
  }
};
