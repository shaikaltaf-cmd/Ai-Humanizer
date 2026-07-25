// ==========================================
// Humanizer AI Analyzer Engine
// Version 2.0
// ==========================================



// ------------------------------
// Split Paragraph Into Sentences
// ------------------------------

function splitSentences(text){

    return text.match(/[^.!?]+[.!?]*/g) || [];

}



// ------------------------------
// Count Words
// ------------------------------

function countWords(sentence){

    sentence = sentence.trim();

    if(sentence==="") return 0;

    return sentence.split(/\s+/).length;

}



// ------------------------------
// Detect Passive Voice
// ------------------------------

function isPassive(sentence){

    return /\b(was|were|been|being|is being|are being|has been|have been)\b/i
    .test(sentence);

}



// ------------------------------
// Starts With
// ------------------------------

function firstWord(sentence){

    const words = sentence.trim().split(/\s+/);

    return words.length
        ? words[0].toLowerCase()
        : "";

}



// ------------------------------
// Detect AI Style
// ------------------------------

function detectAI(sentence){

    const s = sentence.toLowerCase();

    if(s.startsWith("it is important"))
        return "important";

    if(s.startsWith("in today's world"))
        return "today";

    if(s.startsWith("there are many"))
        return "many";

    if(s.startsWith("in conclusion"))
        return "conclusion";

    if(s.startsWith("overall"))
        return "overall";

    return null;

}



// ------------------------------
// Analyze One Sentence
// ------------------------------

function analyzeSentence(sentence){

    const words = countWords(sentence);

    return{

        original:sentence,

        words:words,

        longSentence:words>30,

        veryLong:words>45,

        passive:isPassive(sentence),

        startsWith:firstWord(sentence),

        hasComma:sentence.includes(","),

        question:sentence.trim().endsWith("?"),

        exclamation:sentence.trim().endsWith("!"),

        aiPattern:detectAI(sentence)

    };

}



// ------------------------------
// Analyze Whole Paragraph
// ------------------------------

function analyzeText(text){

    const sentences = splitSentences(text);

    return sentences.map(sentence=>{

        return analyzeSentence(sentence);

    });

}