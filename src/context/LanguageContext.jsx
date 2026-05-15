import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {

  // DEFAULT LANGUAGE = MALAYALAM
  const [lang, setLang] = useState("ml");

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ml" : "en"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}