export const translate = async (text, sourceLang, targetLang) => {
  try {
    console.log("API CALL:", sourceLang, targetLang);

    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=${sourceLang}|${targetLang}`
    );

    const data = await res.json();

    return data.responseData.translatedText || "No translation found";
  } catch (error) {
    console.error(error);
    return "Error translating text";
  }
};