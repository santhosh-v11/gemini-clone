import React, { useEffect,useContext } from 'react'
import './Main.css'
import { assets } from '../../../assets/assets'
import { Context } from '../../Context/Context'
// import  ReactMarkdown from "react-markdown";
const Main = () => {
    const {onSent,input,setInput,recentPrompt,showResult,loading,resultData} = useContext(Context)


  return (
    <div className='main'>
        <div className="nav">
            <p>Gemini</p>
            <img src={assets.user_icon}/>
        </div>
        <div className="main-container">
            {!showResult ?
             <> 
            <div className="greet">
                <p><span>Hello,Dev!!</span></p>
                <p>How can i help you today?</p>
            </div>
            <div className="cards">
                <div className="card">
                    <p>Lorem ipsum dolor sit amet , adipisicing elit</p>
                    <img src={assets.compass_icon}/>
                </div>
                <div className="card">
                    <p>Lorem ipsum dolor sit amet , adipisicing elit</p>
                    <img src={assets.bulb_icon}/>
                </div>
                <div className="card">
                    <p>Lorem ipsum dolor sit amet , adipisicing elit</p>
                    <img src={assets.message_icon}/>
                </div>
                <div className="card">
                    <p>Lorem ipsum dolor sit amet , adipisicing elit</p>
                    <img src={assets.code_icon}/>
                </div>
            </div> </> : <div className='result'>
                <div className="result-title">
                    <img src={assets.user_icon}/>
                    <p>{recentPrompt}</p>
                </div>
                <div className="result-data">
                    <img src={assets.gemini_icon} alt="" />
                    {loading ? <div className='loader'>
                        <hr />
                        <hr />
                        <hr />
                        </div> : <p dangerouslySetInnerHTML={{ __html: resultData }}></p>}
                </div>
            </div>
            
            }
            
            <div className="main-bottom">
                <div className="search">
                    <input  onKeyDown={(e) => { if (e.key === "Enter" && input.trim() !== "") { onSent();}}}
                     onChange={(e)=>setInput(e.target.value)} value={input} type='text' placeholder='Enter a Prompt Here'/>
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        {input ? <img onClick={()=>onSent()} src={assets.send_icon} alt="" /> : null}
                    </div>
                </div>
                <p className='bottom-info'>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quasi, rerum.
                </p>
            </div>
        </div>
    </div>
  )
}

export default Main