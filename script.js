let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-IN"
    window.speechSynthesis.speak(text_speak)

}
//Greetings for ourself
function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning Sir")
    }
    else if(hours>=12 && hours<16){
        speak("Good Afternoon Sir")
    }
    else{
        speak("Good Evening Sir")
    }
}
window.addEventListener("load", ()=>{
    wishMe()
})

let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition= new speechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
    takeCommand(transcript)
}

btn.addEventListener("click", ()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
})
function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none"
    if(message.includes("hello Nova") || message.includes("hello") || message.includes("hi Nova") || message.includes("hi")){
        speak("Hello Sir, what can I help you with?")
    }
    else if(message.includes("who are you")){
        speak("I am Nova, a virtual assistant, created by Naman Sir.")
    }
    else if(message.includes("open YouTube")){
        speak("Opening YouTube")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("open Google")){
        speak("Opening Google")
        window.open("https://www.google.com/")
    }
    else if(message.includes("open Facebook")){
        speak("Opening Facebook")
        window.open("https://www.facebook.com/")
    }
    else if(message.includes("open Instagram")){
        speak("Opening Instagram")
        window.open("https://www.instagram.com/")
    }
    else if(message.includes("open calculator")){
        speak("Opening Calculator")
        window.open("calculator://")
    }
    else if(message.includes("open WhatsApp")){
        speak("Opening WhatsApp")
        window.open("whatsapp://")
    }
    else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric",second:"numeric",hour12:true})
        speak("The time is " + time)
    }
    else if(message.includes("date")){
        let date=new Date().toLocaleDateString()
        speak("Today's date is " + date)
    }
    else{
        let finalText="this is what i found on internet regarding " + message.replace("Nova","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("Nova","")}`)
    }
}