import { Toaster } from "react-hot-toast";
import BaseRoute from "./routes";
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2000,
          style: {
            background: "#333",
            color: "#fff",
          },
        }}
      />
      <BaseRoute />
    </BrowserRouter>
  );
};

export default App;
