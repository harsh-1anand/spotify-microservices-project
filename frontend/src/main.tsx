import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { SongProvider } from "./context/SongContext.tsx";
import { UserProvider } from "./context/UserContext.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

console.log("CLIENT ID:", import.meta.env.VITE_GOOGLE_CLIENT_ID);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <UserProvider>
        <SongProvider>
          <App />
        </SongProvider>
      </UserProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);