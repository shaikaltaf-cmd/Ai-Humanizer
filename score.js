// ======================================
// Humanizer AI Score Engine v1.0
// ======================================


// Count Words
function wordCount(text){

    text=text.trim();

    if(text==="") return 0;

    return text.split(/\s+/).length;

}


// Count Sentences
function sentenceCount(text){

    const s=text.match(/[.!?]+/g);

    return s ? s.length : 1;

}


// Average Sentence Length
function averageSentenceLength(text){

    return wordCount(text)/sentenceCount(text);

}


// Long Words

function longWords(text){

    const words=text.match(/\b[a-zA-Z]+\b/g)||[];

    let count=0;

    words.forEach(word=>{

        if(word.length>=8){

            count++;

        }

    });

    return count;

}



// Repeated Words

function repeatedWords(text){

    const words=(text.toLowerCase().match(/\b[a-z]+\b/g)||[]);

    let repeats=0;

    for(let i=1;i<words.length;i++){

        if(words[i]===words[i-1]){

            repeats++;

        }

    }

    return repeats;

}



// Human Score

function calculateHumanScore(text){

    let score=100;

    const avg=averageSentenceLength(text);

    if(avg>25) score-=20;

    if(avg>35) score-=10;

    const long=longWords(text);

    score-=Math.min(long,15);

    const repeats=repeatedWords(text);

    score-=repeats*5;

    if(score<0) score=0;

    return Math.round(score);

}



// Label

function scoreLabel(score){

    if(score>=90) return "Excellent";

    if(score>=80) return "Very Natural";

    if(score>=70) return "Natural";

    if(score>=60) return "Good";

    if(score>=50) return "Average";

    return "Needs Improvement";

}