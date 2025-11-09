
import { createContext, useState } from "react";
import main from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) =>{

    const[input,setInput] = useState("");
    const[recentPrompt,setRecentPrompt] = useState("")
    const[prevPompts,setPrevPrompts] = useState([]);
    const[showResult,setShowresult] = useState(false);
    const[loading,setLoading] = useState(false);
    const[resultData,setresultData]= useState("");

    const delayPara = (index,nextword) =>{
        setTimeout(function(){
            setresultData(prev=>prev+nextword)
        },50*index)

    }
    const newChat = ()=>{
        setLoading(false)
        setShowresult(false)
    }




    const onSent = async(prompt)=>{

        setresultData("")
        setLoading(true)
        setShowresult(true)
        let responce;
        if(prompt !== undefined){
            responce = await main(prompt);
            setRecentPrompt(prompt)
        }else{
            setPrevPrompts(prev=>[...prev,input])
            setRecentPrompt(input)
            responce = await main(input)
        }
        let responceArray = responce.split("**");
        let newResponce="";
        for(let i=0; i< responceArray.length; i++){
            if(i===0 || i%2 !==1){
                newResponce += responceArray[i]
            }
            else{
                newResponce += "<b>"+responceArray[i]+"</b>"
            }
        }
        let newResponce2 = newResponce.split("*").join("</br>")
        let newResponceArray = newResponce2.split(" ");
        for(let i=0; i<newResponceArray.length; i++){
            const nextword = newResponceArray[i];
            delayPara(i,nextword+" ")
        }
        setLoading(false)
        setInput("")


    }

    // onSent("what's react.js?")

    const contextValue ={
        prevPompts,
        setPrevPrompts,
        onSent,
        recentPrompt,setRecentPrompt,
        loading,setLoading,
        input,setInput,
        showResult,setShowresult,
        resultData,setresultData,
        newChat

    }
    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )

}

export default ContextProvider;