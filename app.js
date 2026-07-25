// ===============================
// Humanizer AI Core Engine v1.0
// ===============================

// Get Elements

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const inputCount = document.getElementById("inputCount");
const outputCount = document.getElementById("outputCount");

const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");


// -------------------------------
// Word Counter
// -------------------------------

function countWords(text){

    text = text.trim();

    if(text==="") return 0;

    return text.split(/\s+/).length;

}


function updateCounters(){

    inputCount.textContent =
        countWords(inputText.value) + " Words";

    outputCount.textContent =
        countWords(outputText.value) + " Words";

}


inputText.addEventListener("input",updateCounters);
outputText.addEventListener("input",updateCounters);


// -------------------------------
// Loading Animation
// -------------------------------

function loadingAnimation(){

    convertBtn.disabled = true;

    let dots = 0;

    convertBtn.innerHTML = "Humanizing";

    const timer = setInterval(()=>{

        dots++;

        if(dots>3) dots=0;

        convertBtn.innerHTML =
        "Humanizing" + ".".repeat(dots);

    },300);

    return timer;

}


function stopLoading(timer){

    clearInterval(timer);

    convertBtn.disabled = false;

    convertBtn.innerHTML = "✨ Humanize";

}



// -------------------------------
// Strip Leftover Markdown
// -------------------------------

function stripMarkdown(text){

    return text

    .replace(/\*\*(.*?)\*\*/g,"$1")   // **bold**

    .replace(/\*(.*?)\*/g,"$1")       // *italics*

    .replace(/__(.*?)__/g,"$1")       // __bold__

    .replace(/_(.*?)_/g,"$1")         // _italics_

    .replace(/^#{1,6}\s+/gm,"")       // # Heading

    .replace(/^-{3,}\s*$/gm,"")       // --- horizontal rule

    .replace(/^>\s?/gm,"")            // > blockquote

    .replace(/`{1,3}([^`]*)`{1,3}/g,"$1"); // `code`

}



// -------------------------------
// Basic Cleanup
// -------------------------------

function cleanText(text){

    return text

    .replace(/\s+/g," ")

    .replace(/([.!?]){2,}/g,"$1")

    .replace(/\s+\./g,".")

    .replace(/\s+,/g,",")

    .replace(/\s+\?/g,"?")

    .replace(/\s+\!/g,"!")

    .trim();

}



// -------------------------------
// Sentence Formatter
// -------------------------------

function capitalizeSentences(text){

    return text.replace(/(^\w|[.!?]\s+\w)/g,function(letter){

        return letter.toUpperCase();

    });

}



// -------------------------------
// Mini Humanizer
// -------------------------------

function basicHumanizer(text){

    text = cleanText(text);

    text = capitalizeSentences(text);

    return text;

}



// -------------------------------
// Convert Button
// -------------------------------

convertBtn.addEventListener("click",()=>{

    const input = inputText.value.trim();

    if(input===""){

        alert("Please enter AI generated text.");

        return;

    }

    const timer = loadingAnimation();

    setTimeout(()=>{

        let result = stripMarkdown(input);

        result = applyDictionary(result);

        result = humanRewrite(result);

        result = applyContractions(result);

        result = applyVariation(result);

        result = capitalizeSentences(result);

        result = cleanText(result);

        const score = calculateHumanScore(result);

        document.getElementById("humanScore").innerHTML =
score + "%";

        document.getElementById("scoreLabel").innerHTML =
scoreLabel(score);

        outputText.value = result;

        updateCounters();

        stopLoading(timer);

    },1200);

});



// -------------------------------
// Copy Button
// -------------------------------

copyBtn.addEventListener("click",()=>{

    if(outputText.value===""){

        alert("Nothing to copy.");

        return;

    }

    navigator.clipboard.writeText(outputText.value);

    copyBtn.innerHTML = "✅ Copied";

    setTimeout(()=>{

        copyBtn.innerHTML = "Copy";

    },1500);

});



// -------------------------------
// Download Button
// -------------------------------

downloadBtn.addEventListener("click",()=>{

    if(outputText.value===""){

        alert("Nothing to download.");

        return;

    }

    const blob = new Blob([outputText.value],{

        type:"text/plain"

    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "humanized-text.txt";

    a.click();

    URL.revokeObjectURL(url);

});



// -------------------------------
// Initialize
// -------------------------------

updateCounters();