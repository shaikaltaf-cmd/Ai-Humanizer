// ==========================================
// Humanizer AI Rewriter Engine v2.0
// ==========================================



// ------------------------------------------
// Rewrite One Sentence
// ------------------------------------------

function rewriteSentence(sentence){

    const pattern = detectPattern(sentence);

    if(!pattern){

        return sentence;

    }

    const replacement = getTemplate(pattern.id);

    if(replacement===null){

        return sentence;

    }

    sentence = sentence.replace(

        pattern.regex,

        replacement

    );

    return sentence;

}



// ------------------------------------------
// Rewrite All Sentences
// ------------------------------------------

function rewriteText(text){

    const sentences = splitSentences(text);

    const output = [];

    for(const sentence of sentences){

        output.push(

            rewriteSentence(sentence)

        );

    }

    return output.join(" ");

}



// ------------------------------------------
// Rewrite Long Sentences
// ------------------------------------------
//
// IMPORTANT: We only split at a comma that is followed by a
// coordinating conjunction (and/but/so/yet/or). That's the only
// place a comma reliably separates two complete, independent
// sentences. Splitting on *any* comma (the old behaviour) chopped
// up subordinate clauses like ", who worked in network security"
// into ungrammatical fragments, and blindly re-joining pieces with
// ". " produced double periods whenever a piece already ended in
// punctuation.

function splitLongSentence(sentence){

    const report = analyzeSentence(sentence);

    if(!report.longSentence){

        return sentence;

    }

    const conjunctionSplit = /,\s+(and|but|so|yet|or)\s+/i;

    const match = sentence.match(conjunctionSplit);

    if(!match){

        return sentence;

    }

    let first = sentence.slice(0,match.index).trim();

    let second = sentence.slice(match.index+match[0].length).trim();

    if(!/[.!?]$/.test(first)){

        first += ".";

    }

    second = second.charAt(0).toUpperCase()+second.slice(1);

    if(!/[.!?]$/.test(second)){

        second += ".";

    }

    return first+" "+second;

}



// ------------------------------------------
// Passive Voice Cleaner
// ------------------------------------------

function simplifyPassive(sentence){

    sentence = sentence

    .replace(/\bhas been\b/gi,"was")

    .replace(/\bhave been\b/gi,"were")

    .replace(/\bis being\b/gi,"is")

    .replace(/\bare being\b/gi,"are")

    .replace(/\bwas being\b/gi,"was")

    .replace(/\bwere being\b/gi,"were");

    return sentence;

}



// ------------------------------------------
// Remove Duplicate Words
// ------------------------------------------

function removeDuplicateWords(sentence){

    return sentence.replace(

        /\b(\w+)\s+\1\b/gi,

        "$1"

    );

}



// ------------------------------------------
// Normalize
// ------------------------------------------

function normalizeSentence(sentence){

    return sentence

    .replace(/\s+/g," ")

    .replace(/([.!?]){2,}/g,"$1")

    .replace(/\s+\./g,".")

    .replace(/\s+,/g,",")

    .replace(/\s+\!/g,"!")

    .replace(/\s+\?/g,"?")

    .trim();

}



// ------------------------------------------
// Human Rewrite Pipeline
// ------------------------------------------

function humanRewrite(text){

    let sentences = splitSentences(text);

    sentences = sentences.map(sentence=>{

        sentence = rewriteSentence(sentence);

        sentence = splitLongSentence(sentence);

        sentence = simplifyPassive(sentence);

        sentence = removeDuplicateWords(sentence);

        sentence = normalizeSentence(sentence);

        return sentence;

    });

    return sentences.join(" ");

}