import React, { useState } from "react";
import { useSpeech, useVoices } from "react-text-to-speech";

const TextToSpeech = () => {
  const [text, setText] = useState("");
  const [lang, setLang] = useState("");
  const [voiceURI, setVoiceURI] = useState("");

  // Get all supported languages & voices from the browser
  const { languages, voices } = useVoices();

  // Pass chosen lang/voiceURI into the hook
  const { Text, speechStatus, start, pause, stop } = useSpeech({
    text,
    lang: lang || undefined,
    voiceURI: voiceURI || undefined,
    rate: 1,
    pitch: 1,
    volume: 1,
  });

  return (
    <div className="max-w-2xl mx-auto mt-10 font-sans">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🗣️ Text-to-Speech (Voice Selection)
      </h2>

      {/* Textarea */}
      <textarea
        rows={5}
        className="w-full p-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
        placeholder="Type something here…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* Dropdowns */}
      <div className="flex flex-col md:flex-row gap-4 items-center mt-4">
        <label className="flex flex-col w-full">
          <span className="text-sm font-medium mb-1">Language</span>
          <select
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
            value={lang}
            onChange={(e) => {
              setLang(e.target.value);
              setVoiceURI(""); // reset voice when language changes
            }}
          >
            <option value="">— Choose Language</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col w-full">
          <span className="text-sm font-medium mb-1">Voice</span>
          <select
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
            value={voiceURI}
            onChange={(e) => setVoiceURI(e.target.value)}
          >
            <option value="">— Choose Voice</option>
            {voices
              .filter((v) => !lang || v.lang === lang)
              .map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name} ({v.lang})
                </option>
              ))}
          </select>
        </label>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-6">
        {speechStatus !== "started" ? (
          <button
            onClick={start}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md"
          >
            ▶️ Speak
          </button>
        ) : (
          <button
            onClick={pause}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md"
          >
            ⏸ Pause
          </button>
        )}
        <button
          onClick={stop}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md"
        >
          ⏹ Stop
        </button>
      </div>

      <p className="mt-4 text-gray-600">Status: {speechStatus}</p>

      <div className="mt-3 text-gray-700 italic">
        <Text />
      </div>
    </div>
  );
};

export default TextToSpeech;
