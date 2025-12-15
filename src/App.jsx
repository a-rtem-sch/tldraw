import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Tldraw } from "tldraw";
import { useSyncDemo } from "@tldraw/sync";
import 'tldraw/tldraw.css'

function App({ roomId }) {
  const store = useSyncDemo({ roomId });
  return (
    <div style={{ width: '95vw', height: '95vh', }}>
      <Tldraw store={store} />
    </div>
  );
}

export default App;
