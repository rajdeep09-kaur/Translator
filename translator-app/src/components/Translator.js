import React, { useState } from "react";
import { translate } from "../services/api";

export default function Translator() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetLang, setTargetLang] = useState("hi");

  const handleTranslate = async () => {
    if (!inputText) return;

    const result = await translate(inputText, "en", targetLang);
    setTranslatedText(result);
  };

  // 🔊 TEXT TO SPEECH
  const speakText = () => {
    if (!translatedText) return;

    const speech = new SpeechSynthesisUtterance(translatedText);
    speech.lang = targetLang;

    window.speechSynthesis.speak(speech);
  };

  // 🌍 MANY LANGUAGES
  const languages = [
    { code: "hi", name: "Hindi 🇮🇳" },
    { code: "fr", name: "French 🇫🇷" },
    { code: "es", name: "Spanish 🇪🇸" },
    { code: "de", name: "German 🇩🇪" },
    { code: "az", name: "Azerbaijani 🇦🇿" },
    { code: "it", name: "Italian 🇮🇹" },
    { code: "pt", name: "Portuguese 🇵🇹" },
    { code: "ru", name: "Russian 🇷🇺" },
    { code: "ja", name: "Japanese 🇯🇵" },
    { code: "ko", name: "Korean 🇰🇷" },
    { code: "ar", name: "Arabic 🇸🇦" },
    { code: "tr", name: "Turkish 🇹🇷" },
    { code: "nl", name: "Dutch 🇳🇱" },
    { code: "pl", name: "Polish 🇵🇱" },
    { code: "sv", name: "Swedish 🇸🇪" },
    { code: "zh", name: "Chinese 🇨🇳" }
  ];

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">🌍 Translator + Audio</h1>

        {/* INPUT */}
        <textarea
          className="input-box"
          placeholder="Enter text in English"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        {/* LANGUAGE */}
        <select
          className="select-box"
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>

        {/* TRANSLATE */}
        <button className="btn" onClick={handleTranslate}>
          Translate
        </button>

        {/* OUTPUT */}
        {translatedText && (
          <div className="output-box">
            <strong>Translated Text:</strong>
            <p>{translatedText}</p>

            {/* 🔊 AUDIO */}
            <button className="btn" onClick={speakText}>
              🔊 Listen
            </button>
          </div>
        )}
      </div>
    </div>
  );
}