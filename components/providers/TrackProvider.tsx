"use client";
import { createContext, useContext, useState } from "react";

export type Track = "de" | "ai";

const TrackContext = createContext<{
  track: Track;
  setTrack: (t: Track) => void;
}>({ track: "de", setTrack: () => {} });

export function TrackProvider({ children }: { children: React.ReactNode }) {
  const [track, setTrack] = useState<Track>("de");
  return (
    <TrackContext.Provider value={{ track, setTrack }}>
      {children}
    </TrackContext.Provider>
  );
}

export const useTrack = () => useContext(TrackContext);
