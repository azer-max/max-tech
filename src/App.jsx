import AppRoutes from "./routes/AppRoutes.jsx";
import CustomCursor from "./components/CustomCursor/CustomCursor.jsx";
import LogoIntro from "./components/LogoIntro/LogoIntro.jsx";

export default function App() {
  return (
    <>
      <LogoIntro />
      <CustomCursor />
      <AppRoutes />
    </>
  );
}
