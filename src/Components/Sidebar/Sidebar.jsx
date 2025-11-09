import React, { useContext, useState } from 'react'
import './Sidebar.css'
import { assets } from '../../../assets/assets'
import { Context } from '../../Context/Context';
const Sidebar = () => {
  const [extend,SetExtend] = useState(false);
  const{onSent,prevPompts,setRecentPrompt,newChat} = useContext(Context);

  const loadPrompt = async(prompt) =>{
    setRecentPrompt(prompt)
    onSent(prompt)
    await onSent(prompt)
  }


  return (
    <div className='sidebar'>
        <div className="top">
            <img onClick={()=>SetExtend(prev=>!prev)} className='menu' src={assets.menu_icon}/>
            <div onClick={()=>newChat()} className="new-chat">
                <img src={assets.plus_icon}/>
                {extend ? <p>New Chat</p> : null}
            </div>
            {extend ? <div className="recent">
              <p className='recent-title'> Recent</p>
              {prevPompts.map((item,index)=>{
                return(
                  <div onClick={()=>loadPrompt(item)} className="recent-entry">
                <img src={assets.message_icon}/>
                <p key={index} >{item.slice(0,18)}</p>
              </div>

                )

              })}
              
            </div> : null}
          </div>
        <div className="bottom">       
          <div className="bottom-item recent-entry">
            <img src={assets.question_icon}/>
            { extend ? <p>Help</p>: null}     
          </div>
          <div className="bottom-item recent-entry">
            <img src={assets.history_icon}/>
            { extend ? <p>Activity</p> : null}
          </div>
          <div className="bottom-item recent-entry">
            <img src={assets.setting_icon}/>
            { extend ? <p>Setting </p> : null}
          </div>
        </div>

    </div>
  )
}

export default Sidebar