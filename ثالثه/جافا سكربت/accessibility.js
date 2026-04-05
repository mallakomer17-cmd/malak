function readText() {
    const utterance = new SpeechSynthesisUtterance(document.body.innerText);
    speechSynthesis.speak(utterance);
}

function increaseText() {
    document.body.style.fontSize = "1.2rem";
}

function decreaseText() {
    document.body.style.fontSize = "1rem";
}

function toggleLanguage() {
    if (document.documentElement.lang === "ar") {
        document.documentElement.lang = "en";
        alert("تم التغيير إلى الإنجليزية");
    } else {
        document.documentElement.lang = "ar";
        alert("تم التغيير إلى العربية");
    }
}