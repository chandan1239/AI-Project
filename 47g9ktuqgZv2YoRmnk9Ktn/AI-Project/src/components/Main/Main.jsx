import React, { useContext } from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'
import { marked } from "marked";

const Main = () => {

  const { 
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input
  } = useContext(Context);

  // ⭐ FIX: Convert <code> tags to Markdown code blocks before rendering
  const formatResponse = (text) => {

    if (!text) return "";

    // 1. Convert <code lang> → ```lang
    text = text.replace(
      /<code\s+(\w+)>/g,
      "```$1\n"
    );

    // 2. Convert </code> → ```
    text = text.replace(/<\/code>/g, "```");

    // 3. Convert markdown to HTML
    return marked(text);
  };

  return (
    <div className='main'>
      <div className="nav">
        <p><span>AI Aggregator</span></p>
        <img src={assets.user_icon} alt="" />
      </div>

      <div className="main-container">

        {showResult ? (
          <div className="result">

            <div className='result-title'>
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>

            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />

              {loading ? (
                <div className="loader">
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                  <hr className="animated-bg" />
                </div>
              ) : (
                // ⭐ Render clean HTML converted from Markdown
                <div dangerouslySetInnerHTML={{ __html: formatResponse(resultData) }}></div>
              )}
            </div>

          </div>
        ) : (
          <>
            <div className="greet">
              <p><span>Hello, Dev</span></p>
              <p><span>How can I help you today?</span></p>
            </div>

            <div className="cards">
              <div className="card">
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Improve the readability of the following code</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        )}


        <div className="main-bottom">
          <div className="search-box">
            <input 
              onChange={(e) => setInput(e.target.value)} 
              value={input} 
              type="text" 
              placeholder='Enter a prompt here' 
            />
            <div>
              <img src={assets.gallery_icon} width={30} alt="" />
              <img src={assets.mic_icon} width={30} alt="" />
              {input ? <img onClick={() => onSent()} src={assets.send_icon} width={30} alt="" /> : null}
            </div>
          </div>

          <p className="bottom-info">
            AI Aggregator may display inaccurate info, including about people, so double-check its responses.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Main
