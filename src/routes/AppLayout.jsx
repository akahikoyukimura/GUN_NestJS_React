import { Outlet } from "react-router-dom";
import { ThemeProvider, useTheme } from "../contexts/ThemeContext";

const AppLayout = () => {
  return (
    <ThemeProvider>
      <Outlet />
    </ThemeProvider>
  );
};

export default AppLayout;
