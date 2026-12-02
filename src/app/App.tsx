import { BrowserRouter } from "react-router-dom";
import { LocaleProvider } from "../shared/lib/i18n";
import { AppRoutes } from "./routes";

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </LocaleProvider>
  );
}
