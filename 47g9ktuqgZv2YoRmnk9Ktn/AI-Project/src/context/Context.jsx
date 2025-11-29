import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  function delayPara(index, nextWord) {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  }

  const onSent = async (prompt) => {
    // prepare
    setResultData("");
    setLoading(true);
    setShowResult(true);

    const userPrompt = prompt !== undefined ? prompt : input;

    // push to history if coming from input (only once)
    if (prompt === undefined && input.trim()) {
      setPrevPrompts((p) => [...p, input]);
    }

    setRecentPrompt(userPrompt);

    // ---------- IMAGE HANDLING (early return) ----------
    const imgWords = ["image", "generate image", "picture", "photo", "show me"];
    const askImage = imgWords.some((w) => userPrompt.toLowerCase().includes(w));

    if (askImage) {
      // show loader immediately
      setLoading(true);
      setShowResult(true);

      // small delay to mimic typing, then show image
      setTimeout(() => {
        setLoading(false);
        // bigger, responsive image + fade-in using onload
        setResultData(
          `<img src="/cat.jpg" alt="cat" style="width:450px;max-width:95%;border-radius:12px;opacity:0;transition:opacity .8s ease-in-out;display:block;margin-top:10px;" onload="this.style.opacity=1" />`
        );
      }, 1200);

      setInput("");
      return; // IMPORTANT: prevent text animation from running
    }

    // ---------- NORMAL TEXT FLOW ----------
    try {
      const response = await runChat(userPrompt || "");
      // convert bold markers (**text**) to <b> and single * to line breaks (your original logic)
      let responseArray = response.split("**");
      let newArray = "";
      for (let i = 0; i < responseArray.length; i++) {
        if (i === 0 || i % 2 !== 1) newArray += responseArray[i];
        else newArray += "<b>" + responseArray[i] + "</b>";
      }

      // replace single-star separators with line breaks, then split words for animation
      responseArray = newArray.split("*").join("</br>").split(" ");

      // animate word-by-word
      for (let i = 0; i < responseArray.length; i++) {
        delayPara(i, responseArray[i] + " ");
      }
    } catch (err) {
      console.error(err);
      setResultData("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setResultData("");
  };

  return (
    <Context.Provider
      value={{
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat,
      }}
    >
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
