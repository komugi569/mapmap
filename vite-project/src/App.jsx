import { Analytics } from "@vercel/analytics/react";
import MapContainer from "./components/MapContainer";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <MapContainer />
      <Analytics />
    </div>
  );
}