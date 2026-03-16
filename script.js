const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");

const copyInput = document.getElementById("copyInput");
const copyOutput = document.getElementById("copyOutput");

const speakInput = document.getElementById("speakInput");
const speakOutput = document.getElementById("speakOutput");

const charCount = document.getElementById("charCount");

const loading = document.getElementById("loading");

let debounceTimer;


/* CHARACTER COUNTER */

inputText.addEventListener("input", () => {

charCount.textContent = `${inputText.value.length}/500`;

debounceTranslate();

});


/* TRANSLATION FUNCTION */

function translateText(){

if(inputText.value.trim() === "") return;

loading.style.display = "block";

const text = inputText.value;
const source = sourceLang.value;
const target = targetLang.value;

fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`)

.then(response => response.json())

.then(data => {

outputText.value = data.responseData.translatedText;

loading.style.display = "none";

})

.catch(error => {

loading.style.display = "none";

console.error(error);

alert("Translation failed");

});

}


/* DEBOUNCE FUNCTION (LIVE TRANSLATION) */

function debounceTranslate(){

clearTimeout(debounceTimer);

debounceTimer = setTimeout(() => {

translateText();

}, 700);

}


/* TRANSLATE BUTTON */

translateBtn.addEventListener("click", translateText);


/* DEFAULT TRANSLATION WHEN PAGE LOADS */

window.onload = translateText;


/* SWAP LANGUAGES */

swapBtn.addEventListener("click", () => {

let temp = sourceLang.value;
sourceLang.value = targetLang.value;
targetLang.value = temp;

let tempText = inputText.value;
inputText.value = outputText.value;
outputText.value = tempText;

translateText();

});


/* COPY FUNCTIONS */

copyInput.onclick = () => navigator.clipboard.writeText(inputText.value);

copyOutput.onclick = () => navigator.clipboard.writeText(outputText.value);


/* TEXT TO SPEECH */

speakInput.onclick = () => {

let speech = new SpeechSynthesisUtterance(inputText.value);
speech.lang = sourceLang.value;

speechSynthesis.speak(speech);

};

speakOutput.onclick = () => {

let speech = new SpeechSynthesisUtterance(outputText.value);
speech.lang = targetLang.value;

speechSynthesis.speak(speech);

};

/* DARK MODE */

const darkToggle = document.getElementById("darkModeToggle");

darkToggle.addEventListener("click", () => {

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

darkToggle.textContent = "☀ Light Mode";

}else{

darkToggle.textContent = "🌙 Dark Mode";

}

});