import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  songs: [],
};

const librarySlice = createSlice({
  name: "library",
  initialState,
  reducers: {
    addSong: (state, action) => {
      const newSong = action.payload;
      const exists = state.songs.some(
        (song) => song.id === newSong.id || song.idTrack === newSong.idTrack
      );
      if (!exists) {
        state.songs.push(newSong);
      }
    },
    removeSong: (state, action) => {
      const idToRemove = action.payload;
      state.songs = state.songs.filter(
        (song) => song.id !== idToRemove && song.idTrack !== idToRemove
      );
    },
  },
});

export const { addSong, removeSong } = librarySlice.actions;
export default librarySlice.reducer;
