import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { BsStars } from "react-icons/bs";
import { HiOutlineCode } from "react-icons/hi";
import { GoogleGenAI } from "@google/genai";
import { FiRefreshCcw } from "react-icons/fi";
import { PiExportBold } from "react-icons/pi";
import { ImNewTab } from "react-icons/im";
import { IoCopy } from "react-icons/io5";
import Editor from '@monaco-editor/react';
import { IoCloseSharp } from "react-icons/io5";
import { ToastContainer, toast } from 'react-toastify';

import Select from 'react-select';
import { CircleLoader } from "react-spinners";

const Home = () => {
    const options = [
        { value: 'html-css', label: 'HTML + CSS' },
        { value: 'html-tailwind', label: 'HTML + TAILWIND CSS' },
        { value: 'html-css-js', label: 'HTML + CSS +JS' },
        { value: 'html-tailwind-bootstrap', label: 'HTML + TAILWIND + BOOTSTRAP' },
    ];
    const [outputScreen, setOutputScreen] = useState(false)
    const [tab, setTab] = useState(1)
    const [prompt, setprompt] = useState("");
    const [frameWork, setframeWork] = useState(options[0]);
    const [code, setCode] = useState("")
    const [loading, setloading] = useState(false)
    const [isNewTabOpen, setIsNewTabOpen] = useState(false);

    function extractCode(response) {
        const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
        return match ? match[1].trim() : response.trim();
    }
    // The client gets the API key from the environment variable `GEMINI_API_KEY`.
    const ai = new GoogleGenAI({ apiKey: "AIzaSyBmjULBE4GPoZV1coOI3pIholxvxOFU_DE" });
    async function getResponse() {
        setloading(true);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `
     You are an experienced programmer with expertise in web development and UI/UX design. You create modern, animated, and fully responsive UI components. You are highly skilled in HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, React, Next.js, Vue.js, Angular, and more.

Now, generate a UI component for: ${prompt}  
Framework to use: ${frameWork.value}  

Requirements:  
The code must be clean, well-structured, and easy to understand.  
Optimize for SEO where applicable.  
Focus on creating a modern, animated, and responsive UI design.  
Include high-quality hover effects, shadows, animations, colors, and typography.  
Return ONLY the code, formatted properly in **Markdown fenced code blocks**.  
Do NOT include explanations, text, comments, or anything else besides the code.  
And give the whole code in a single HTML file.
    `
        });
        console.log(response.text);
        setCode(extractCode(response.text));
        setOutputScreen(true);
        setloading(false);

    };
    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(code);
            toast.success('Copied to clipboard!');
        } catch (err) {
            console.error('Failed to copy: ', err);
            toast.error('Failed to copy: ', err);
        }
    }

    const downloadCode = () => {
        const filename = "GenUI-Code.html";
        const blob = new Blob([code], { type: 'text/plain' });
        let url =  URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);   
        toast.success('Download Completed!');
    }
    return (
        <>
            <Navbar />
            <div className='flex items-center px-[100px] justify-between gap-[30px]'>
                <div className="left w-[50%] h-[auto] py-[30px] rounded-xl bg-[#141319] mt-5 p-[20px]">
                    <h3 className='text-[25px] font-semibold sp-text'>AI Component Generator</h3>
                    <p className='text-[gray] mt-2 text-[16px]'>Desribe Your Components and Let AI will Give You The Code</p>
                    <p className='text-[15px] font-[700] mt-4 '>FrameWorks</p>
                    <Select
                        className='mt-2'
                        options={options}
                        placeholder="Select an option"
                        theme={(theme) => ({
                            ...theme,
                            colors: {
                                ...theme.colors,
                                primary25: "#333", // option hover color
                                primary: "#6c63ff", // selected border color
                                neutral0: "#1e1e1e", // background
                                neutral80: "#fff", // text color
                                neutral20: "#444", // border color
                                neutral50: "#aaa", // placeholder color
                            },
                        })}
                        styles={{
                            control: (base) => ({
                                ...base,
                                backgroundColor: "#1e1e1e",
                                borderColor: "#444",
                                color: "#fff",
                                boxShadow: "none",
                                "&:hover": { borderColor: "#6c63ff" },
                            }),
                            menu: (base) => ({
                                ...base,
                                backgroundColor: "#1e1e1e",
                            }),
                            option: (base, state) => ({
                                ...base,
                                backgroundColor: state.isSelected
                                    ? "#6c63ff"
                                    : state.isFocused
                                        ? "#333"
                                        : "#1e1e1e",
                                color: "#fff",
                                cursor: "pointer",
                            }),
                            singleValue: (base) => ({
                                ...base,
                                color: "#fff",
                            }),
                            input: (base) => ({
                                ...base,
                                color: "#fff",
                            }),
                            placeholder: (base) => ({
                                ...base,
                                color: "#aaa",
                            }),

                        }}
                        onChange={(e) => {
                            setframeWork(e.value)
                            console.log(e)
                        }}
                    />
                    <p className='text-[15px] font-[700] mt-5 '>Describe Your Components</p>
                    <textarea onChange={(e) => { setprompt(e.target.value) }} value={prompt} className='w-full min-h-[200px] rounded-xl bg-[#09090B] mt-3 p-[10px]' placeholder='Describe Your Component in detail and let ai will code for your components'></textarea>
                    <div className='flex items-center justify-between'>
                        <p className='text-[gray]'>Click on Generate Button To Generate Your Code</p>
                        <button onClick={getResponse} className="generate flex items-center p-[15px] rounded-lg border-0 bg-gradient-to-r from-purple-400 to-purple-600 mt-3  px-[20px] gap-[10px] transition-all hover:opacity-[0.8]">Generate 
                           {
                            loading === false ?
                            <>
                                <i><BsStars /></i> 
                            </> : ""
                           }
                            {
                                loading === true ?
                                    <>

                                        <CircleLoader color='white' size={20} />

                                    </> : ""
                            }

                            </button>

                    </div>
                </div>
                <div className="right relative mt-2 w-[50%] h-[80vh] bg-[#141319] rounded-xl ">

                    {
                        outputScreen === false ?
                            <>


                                <div className="skeleton w-full h-full flex items-center flex-col justify-center">
                                    <div className="circle p-[20px] w-[70px] h-[70px] rounded-[50%] bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center text-[30px]" ><i><HiOutlineCode /></i></div>
                                    <p className='text-[16px] text-[gray] mt-2'>Your Compnents and Code will Appear Here</p>

                                </div>
                            </> : <>
                                <div className="top w-full h-[60px] bg-[#17171C] flex items-center gap-[15px] px-[20px]">
                                    <button onClick={() => { setTab(1) }} className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${tab === 1 ? "bg-[#333]" : ""}`}>Code</button>
                                    <button onClick={() => { setTab(2) }} className={`btn w-[50%] p-[10px] rounded-xl cursor-pointer transition-all ${tab === 2 ? "bg-[#333]" : ""}`}>Preview</button>
                                </div>
                                <div className="top-2 w-full h-[60px] bg-[#17171C] flex items-center justify-between gap-[15px] px-[20px]">
                                    <div className="left">
                                        <p className='font-bold'>Code Editor</p>
                                    </div>
                                    <div className="right flex items-center gap-[10px]">
                                        {
                                            tab === 1 ?
                                                <>
                                                    <button className="copy w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]" onClick={copyCode}><IoCopy /></button>

                                                    <button className="export  w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]" onClick={downloadCode}><PiExportBold /> </button>

                                                </>
                                                :
                                                <>
                                                    <button className="new-tab w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]" onClick={()=> setIsNewTabOpen(true)}><ImNewTab /> </button>

                                                    <button className="export  w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]"><FiRefreshCcw /> </button>

                                                </>
                                        }


                                    </div>

                                </div>
                                <div className="editor h-full ">
                                    {
                                        tab === 1 ?
                                            <>
                                                <Editor

                                                    height="100%"
                                                    theme='vs-dark'
                                                    Language="html"
                                                    value={code}
                                                // onMount={handleEditorDidMount}
                                                />
                                            </> :
                                            <>
                                                <iframe  srcDoc={code} className="preview w-full h-full bg-white text-black flex items-center justify-center">
                                                </iframe>

                                            </>
                                    }
                                </div>

                            </>
                    }
                </div>
            </div>

{
    isNewTabOpen === true ? 
    <>
    <div className="container absolute left-0 top-0 right-0 bottom-0 bg-white w-screen min-h-screen overflow-auto">
        <div className="top text-black w-full h-[60px] flex items-center justify-between px-[20px]">
            <div className="left">
                <p className="font-bold">Preview</p>
            </div>
    <div className="right flex items-center gap-[10px]">
        <button className="copy w-[40px] h-[40px] rounded-xl border-[1px] border-zinc-800 flex items-center justify-center transition-all hover:bg-[#333]" onClick={() => { setIsNewTabOpen(false) }}><IoCloseSharp /></button>

    </div>
        </div>
    <iframe srcDoc={code} className='w-full h-full'></iframe>

    </div>
    
    </> : ""
}

        </>
    )
}

export default Home







