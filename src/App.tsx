import { RouterProvider } from "react-router-dom";
import "./App.css";
import { router } from "./routes/router.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

function App() {
  const[queryClient] = useState(new QueryClient);
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Toaster/>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  );
}

export default App;
