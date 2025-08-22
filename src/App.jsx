import React, { useState } from "react";
import { useSpeech, useVoices } from "react-text-to-speech";
import TextToSpeech from "./page/TextToSpeech";
import Navbar from "./component/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <TextToSpeech />
    </>
  );
}
