import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import store from "./store/redux/store";

// <Provider store={store}> menghubungkan Redux Store ke seluruh komponen React
// agar komponen di dalamnya bisa memakai useSelector dan useDispatch.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
