import ReactDOM from "react-dom/client";
import "../node_modules/font-awesome/css/font-awesome.min.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import "bootstrap-icons/font/bootstrap-icons.css";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "react-hot-toast";
import { LoadingProvider } from "./contexts/LoadingContext";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider } from "./contexts/AuthContext";
import AppRoutes from "./routes/AppRoutes";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <LoadingProvider>
    <ToastProvider>
      <BrowserRouter>
        <ScrollToTop>
          <Provider store={store}>
            <AuthProvider>
              <AppRoutes />
            </AuthProvider>
          </Provider>
        </ScrollToTop>
        <Toaster />
      </BrowserRouter>
    </ToastProvider>
  </LoadingProvider>,
);
