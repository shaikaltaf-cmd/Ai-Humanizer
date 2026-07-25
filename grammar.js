// ======================================
// Humanizer AI Grammar Engine v1.0
// ======================================


// Common contractions

const contractions = {

"do not":"don't",
"does not":"doesn't",
"did not":"didn't",

"cannot":"can't",
"can not":"can't",

"will not":"won't",

"would not":"wouldn't",
"should not":"shouldn't",
"could not":"couldn't",

"is not":"isn't",
"are not":"aren't",
"was not":"wasn't",
"were not":"weren't",

"has not":"hasn't",
"have not":"haven't",
"had not":"hadn't",

"it is":"it's",
"that is":"that's",
"there is":"there's",
"what is":"what's",

"i am":"I'm",
"i have":"I've",
"i will":"I'll",

"you are":"you're",
"we are":"we're",
"they are":"they're"

};


// Remove AI sounding transitions

const removePhrases = [

"overall,",
"in conclusion,",
"it should be noted that",
"it can be observed that",
"as previously mentioned",
"in today's world,",
"it is evident that",
"needless to say",
"without a doubt"

];



// Human sentence starters

const starters = [

"",
"",
"",
"Actually, ",
"Basically, ",
"In simple terms, ",
"Overall, ",
"For example, "

];



// -------------------------------------
// Apply Contractions
// -------------------------------------

function applyContractions(text){

    for(const key in contractions){

        const regex = new RegExp("\\b"+key+"\\b","gi");

        text = text.replace(regex,contractions[key]);

    }

    return text;

}



// -------------------------------------
// Remove AI Phrases
// -------------------------------------

function removeAITransitions(text){

    removePhrases.forEach(item=>{

        const regex = new RegExp(item,"gi");

        text = text.replace(regex,"");

    });

    return text;

}



// -------------------------------------
// Clean Spaces
// -------------------------------------

function cleanSpacing(text){

    return text

    .replace(/\s+/g," ")

    .replace(/\s+\./g,".")
    .replace(/\s+,/g,",")
    .replace(/\s+\!/g,"!")
    .replace(/\s+\?/g,"?")

    .trim();

}



// -------------------------------------
// Split Long Sentences
// -------------------------------------

function splitLongSentences(text){

    const sentences = text.split(/(?<=[.!?])\s+/);

    let result=[];

    sentences.forEach(sentence=>{

        if(sentence.length>140){

            let pieces = sentence.split(",");

            result.push(...pieces);

        }

        else{

            result.push(sentence);

        }

    });

    return result.join(". ");

}



// -------------------------------------
// Add Human Style
// -------------------------------------

function addVariation(text){

    const sentences = text.split(/(?<=[.!?])\s+/);

    const result = sentences.map((sentence,index)=>{

        sentence=sentence.trim();

        if(sentence.length<15){

            return sentence;

        }

        if(index%3===0){

            const start =
            starters[Math.floor(Math.random()*starters.length)];

            return start+sentence.charAt(0).toLowerCase()+sentence.slice(1);

        }

        return sentence;

    });

    return result.join(" ");

}



// -------------------------------------
// Capitalize
// -------------------------------------

function capitalize(text){

    return text.replace(

        /(^\w|[.!?]\s+\w)/g,

        function(letter){

            return letter.toUpperCase();

        }

    );

}



// -------------------------------------
// Main Grammar Engine
// -------------------------------------

function improveGrammar(text){

    text = applyContractions(text);

    text = removeAITransitions(text);

    text = splitLongSentences(text);

    text = cleanSpacing(text);

    text = addVariation(text);

    text = capitalize(text);

    return text;

}