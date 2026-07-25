// ==========================================
// Humanizer AI Variation Engine
// Version 2.0
// ==========================================



// ------------------------------------------
// Human Sentence Starters
// ------------------------------------------

const sentenceOpeners=[

"",
"",
"",
"Actually, ",
"Basically, ",
"Honestly, ",
"In simple terms, ",
"For example, ",
"Interestingly, ",
"In fact, ",
"At the same time, ",
"On the other hand, "

];



// ------------------------------------------
// Ending Variations
// ------------------------------------------

const sentenceEndings=[

"",
"",
"",
" really.",
" in practice.",
" most of the time.",
" for many people.",
" nowadays."

];



// ------------------------------------------
// Human Fillers
// ------------------------------------------

const fillers=[

"just",
"quite",
"pretty",
"really",
"simply"

];



// ------------------------------------------
// Random Number
// ------------------------------------------

function random(max){

    return Math.floor(Math.random()*max);

}



// ------------------------------------------
// Random Item
// ------------------------------------------

function pick(list){

    return list[random(list.length)];

}



// ------------------------------------------
// Add Human Sentence Starters
// ------------------------------------------

function varySentenceStarts(text){

    let sentences=text.split(/(?<=[.!?])\s+/);

    let lastStart="";

    let sinceLast=0;

    sentences=sentences.map((sentence)=>{

        sentence=sentence.trim();

        sinceLast++;

        if(sentence.length<25)
            return sentence;

        // Never touch two sentences in a row, and only vary
        // occasionally so openers don't pile up.
        if(sinceLast<3 || Math.random()>0.35)
            return sentence;

        let start=pick(sentenceOpeners);

        let attempts=0;

        // Don't reuse the same opener twice in a row.
        while(start===lastStart && attempts<5){

            start=pick(sentenceOpeners);

            attempts++;

        }

        if(start===""){

            sinceLast=0;

            return sentence;

        }

        lastStart=start;

        sinceLast=0;

        sentence=

        sentence.charAt(0).toLowerCase()

        +

        sentence.slice(1);

        return start+sentence;

    });

    return sentences.join(" ");

}



// ------------------------------------------
// Add Ending Variation
// ------------------------------------------

function varySentenceEnds(text){

    let sentences=text.split(/(?<=[.!?])\s+/);

    sentences=sentences.map(sentence=>{

        if(sentence.length<35)
            return sentence;

        if(Math.random()<0.70)
            return sentence;

        sentence=sentence.replace(/[.!?]$/,"");

        return sentence+

        pick(sentenceEndings)

        +".";

    });

    return sentences.join(" ");

}



// ------------------------------------------
// Replace Repeated "very"
// ------------------------------------------

function reduceIntensifiers(text){

    return text

    .replace(/\bvery very\b/gi,"very")

    .replace(/\breally really\b/gi,"really")

    .replace(/\bquite quite\b/gi,"quite");

}



// ------------------------------------------
// Small Human Fillers
// ------------------------------------------

const linkingWords = new Set([

"is","was","are","were","seems","seemed",

"looks","looked","feels","felt","became",

"becomes","appears","appeared"

]);

function insertFillers(text){

    const words=text.split(" ");

    const result=[];

    for(let i=0;i<words.length;i++){

        result.push(words[i]);

        const bare=words[i].toLowerCase().replace(/[.,!?]/g,"");

        // Only insert a filler right after a linking verb, e.g.
        // "was really" or "seems quite" — this is always
        // grammatical, unlike dropping a filler in at random.
        if(linkingWords.has(bare) && Math.random()<0.25){

            result.push(pick(fillers));

        }

    }

    return result.join(" ");

}



// ------------------------------------------
// Remove Double Spaces
// ------------------------------------------

function normalizeVariation(text){

    return text

    .replace(/\s+/g," ")

    .replace(/([.!?]){2,}/g,"$1")

    .replace(/\s+\./g,".")

    .replace(/\s+,/g,",")

    .replace(/\s+\?/g,"?")

    .replace(/\s+\!/g,"!")

    .trim();

}



// ------------------------------------------
// Main Variation Engine
// ------------------------------------------

function applyVariation(text){

    text=varySentenceStarts(text);

    text=varySentenceEnds(text);

    text=reduceIntensifiers(text);

    text=insertFillers(text);

    text=normalizeVariation(text);

    return text;

}