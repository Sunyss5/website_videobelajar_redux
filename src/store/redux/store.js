import { configureStore } from "@reduxjs/toolkit";
import coursesReducer from "./coursesSlice";

// Konfigurasi Redux Store sebagai pusat penyimpanan state global aplikasi.
// Key "courses" menentukan alamat state saat dibaca via useSelector (state.courses).
export const store = configureStore({
  reducer: {
    courses: coursesReducer,
  },
});

export default store;
