let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

/* ================= SPEAK ================= */
function speak(text, lang) {
    window.speechSynthesis.cancel();
    let u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 1;
    u.pitch = 1;
    u.volume = 1;
    window.speechSynthesis.speak(u);
}

/* ================= SIMPLE LANGUAGE DECISION ================= */
// Hinglish ko Hindi maanege
function replyInHindi(msg) {
    const hindiWords = [
        "namaste", "kya", "kaun", "tum", "aap",
        "kholo", "batao", "samay", "kitna",
        "tareekh", "aaj"
    ];
    return hindiWords.some(word => msg.includes(word));
}

/* ================= GREET ================= */
function wishMe() {
    let h = new Date().getHours();
    speak(
        h < 12 ? "Good Morning Sir" :
        h < 16 ? "Good Afternoon Sir" :
        "Good Evening Sir",
        "en-US"
    );
}
window.addEventListener("load", wishMe);

/* ================= SPEECH RECOGNITION ================= */
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

// ⭐ IMPORTANT: English engine = English + Hindi both catch
recognition.lang = "en-US";
recognition.continuous = false;
recognition.interimResults = false;

recognition.onresult = (e) => {
    let msg = e.results[0][0].transcript.toLowerCase();
    content.innerText = msg;
    takeCommand(msg);
};

/* ================= BUTTON ================= */
btn.addEventListener("click", () => {
    recognition.start();
    btn.style.display = "none";
    voice.style.display = "block";
});

/* ================= COMMAND HANDLER ================= */
function takeCommand(msg) {
    btn.style.display = "flex";
    voice.style.display = "none";

    let hindi = replyInHindi(msg);

    /* HELLO */
    if (msg.includes("hello") || msg.includes("hi") || msg.includes("namaste")) {
        hindi
            ? speak("Namaste Sir, main Nova hoon. Bataiye main kya madad kar sakti hoon", "hi-IN")
            : speak("Hello Sir, I am Nova. How can I help you?", "en-US");
    }

    /* WHO ARE YOU */
    else if (msg.includes("who are you") || msg.includes("kaun ho")) {
        hindi
            ? speak("Main Nova hoon, ek virtual assistant, jise Naman Sir ne banaya hai", "hi-IN")
            : speak("I am Nova, a virtual assistant created by Naman Sir", "en-US");
    }

    /* YOUTUBE */
    else if (msg.includes("youtube")) {
        hindi
            ? speak("YouTube khola ja raha hai", "hi-IN")
            : speak("Opening YouTube", "en-US");
        window.open("https://www.youtube.com/");
    }

    /* GOOGLE */
    else if (msg.includes("google")) {
        hindi
            ? speak("Google khola ja raha hai", "hi-IN")
            : speak("Opening Google", "en-US");
        window.open("https://www.google.com/");
    }

    /* TIME */
    else if (msg.includes("time") || msg.includes("samay")) {
        let time = new Date().toLocaleTimeString("en-IN");
        hindi
            ? speak("Abhi samay hai " + time, "hi-IN")
            : speak("The time is " + time, "en-US");
    }

    /* DATE */
    else if (msg.includes("date") || msg.includes("tareekh")) {
        let date = new Date().toLocaleDateString("en-IN");
        hindi
            ? speak("Aaj ki tareekh hai " + date, "hi-IN")
            : speak("Today's date is " + date, "en-US");
    }

    /* FALLBACK */
    else {
        hindi
            ? speak("Main internet par iske baare mein jaankari de rahi hoon", "hi-IN")
            : speak("Here is what I found on the internet", "en-US");

        window.open(`https://www.google.com/search?q=${msg}`);
    }
}
