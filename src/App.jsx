import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Tldraw } from "tldraw";
import { useSyncDemo } from "@tldraw/sync";

function App({ roomId }) {
  const store = useSyncDemo({ roomId });
  return (
    <>
      <Tldraw store={store} />
    </>
  );
}

export default App;
