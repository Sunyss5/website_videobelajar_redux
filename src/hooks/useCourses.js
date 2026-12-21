import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addCourse as addCourseThunk,
  clearError,
  editCourse as editCourseThunk,
  fetchCourses as fetchCoursesThunk,
  removeCourse as removeCourseThunk,
} from "../store/redux/coursesSlice";

// Custom Hook penghubung komponen React dengan Redux Store (state.courses).
// Komponen cukup memanggil useCourses() tanpa perlu mengurus detail dispatch & selector berulang kali.
export default function useCourses() {
  // useDispatch: untuk mengirim (dispatch) action/thunk ke Redux Store
  const dispatch = useDispatch();

  // useSelector: untuk membaca data terbaru dari Redux Store (key "courses" di store.js)
  const {
    items: courses,
    isLoading,
    isSubmitting,
    error,
  } = useSelector((state) => state.courses);

  // READ awal otomatis saat komponen pertama kali tampil (mount)
  useEffect(() => {
    dispatch(fetchCoursesThunk());
  }, [dispatch]);

  // READ manual (dipanggil tombol "Muat Ulang" atau "Coba Lagi")
  const fetchCourses = useCallback(() => {
    return dispatch(fetchCoursesThunk());
  }, [dispatch]);

  // CREATE — kirim thunk addCourse ke MockAPI lalu cek apakah statusnya fulfilled
  const addCourse = useCallback(
    async (newCourseData) => {
      const resultAction = await dispatch(addCourseThunk(newCourseData));
      if (addCourseThunk.fulfilled.match(resultAction)) {
        return { success: true, data: resultAction.payload };
      }
      return { success: false, error: resultAction.payload };
    },
    [dispatch]
  );

  // UPDATE — kirim thunk editCourse ke MockAPI lalu cek apakah statusnya fulfilled
  const editCourse = useCallback(
    async (updatedCourse) => {
      const resultAction = await dispatch(editCourseThunk(updatedCourse));
      if (editCourseThunk.fulfilled.match(resultAction)) {
        return { success: true, data: resultAction.payload };
      }
      return { success: false, error: resultAction.payload };
    },
    [dispatch]
  );

  // DELETE — kirim thunk removeCourse ke MockAPI lalu cek apakah statusnya fulfilled
  const removeCourse = useCallback(
    async (courseId) => {
      const resultAction = await dispatch(removeCourseThunk(courseId));
      if (removeCourseThunk.fulfilled.match(resultAction)) {
        return { success: true };
      }
      return { success: false, error: resultAction.payload };
    },
    [dispatch]
  );

  // Aksi sinkron untuk membersihkan pesan error di Redux Store
  const resetError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    courses,
    isLoading,
    isSubmitting,
    error,
    fetchCourses,
    addCourse,
    editCourse,
    removeCourse,
    resetError,
  };
}
