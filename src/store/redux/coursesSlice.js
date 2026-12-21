import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createCourse,
  deleteCourse,
  getCourses,
  updateCourse,
} from "../../services/api/courseService";

// Helper untuk mengambil pesan error ramah dari Axios interceptor
const getErrorMessage = (err, fallback) =>
  err?.friendlyMessage || err?.message || fallback;

// ==================== 1. ASYNC THUNKS (KURIR API) ====================

// READ — Ambil semua kelas dari MockAPI
export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async (_, { rejectWithValue }) => {
    try {
      return await getCourses();
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Gagal memuat daftar kelas."));
    }
  }
);

// CREATE — Tambah kelas baru ke MockAPI
export const addCourse = createAsyncThunk(
  "courses/addCourse",
  async (newCourseData, { rejectWithValue }) => {
    try {
      return await createCourse(newCourseData);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Gagal menambahkan kelas baru."));
    }
  }
);

// UPDATE — Edit kelas berdasarkan ID di MockAPI
export const editCourse = createAsyncThunk(
  "courses/editCourse",
  async (updatedCourse, { rejectWithValue }) => {
    try {
      return await updateCourse(updatedCourse.id, updatedCourse);
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Gagal memperbarui data kelas."));
    }
  }
);

// DELETE — Hapus kelas di MockAPI, lalu kembalikan ID-nya untuk menghapus dari state
export const removeCourse = createAsyncThunk(
  "courses/removeCourse",
  async (courseId, { rejectWithValue }) => {
    try {
      await deleteCourse(courseId);
      return courseId;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err, "Gagal menghapus kelas."));
    }
  }
);

// ==================== 2. INITIAL STATE ====================

const initialState = {
  items: [],
  isLoading: false,
  isSubmitting: false,
  error: null,
};

// ==================== 3. SLICE (PENGELOLA STATE) ====================

const coursesSlice = createSlice({
  name: "courses",
  initialState,

  // Aksi SINKRON (tidak memanggil API)
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },

  // Aksi ASINKRON (menanggapi pending / fulfilled / rejected dari thunk di atas)
  extraReducers: (builder) => {
    builder
      // --- READ (fetchCourses) ---
      .addCase(fetchCourses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Gagal memuat daftar kelas.";
      })

      // --- CREATE (addCourse) ---
      .addCase(addCourse.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(addCourse.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.items.unshift(action.payload); // Tambah kelas baru di urutan paling atas
      })
      .addCase(addCourse.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload || "Gagal menambahkan kelas baru.";
      })

      // --- UPDATE (editCourse) ---
      .addCase(editCourse.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(editCourse.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.items = state.items.map((course) =>
          course.id === action.payload.id ? action.payload : course
        );
      })
      .addCase(editCourse.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload || "Gagal memperbarui data kelas.";
      })

      // --- DELETE (removeCourse) ---
      .addCase(removeCourse.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(removeCourse.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.items = state.items.filter((course) => course.id !== action.payload);
      })
      .addCase(removeCourse.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload || "Gagal menghapus kelas.";
      });
  },
});

export const { clearError } = coursesSlice.actions;
export default coursesSlice.reducer;