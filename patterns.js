// ==========================================
// Humanizer AI Pattern Engine
// Version 2.0
// ==========================================



// ------------------------------
// AI Writing Patterns
// ------------------------------

const aiPatterns = [

{
    id:"important",
    regex:/^it is important to\b/i,
    priority:1
},

{
    id:"understand",
    regex:/^it is important to understand that\b/i,
    priority:2
},

{
    id:"today",
    regex:/^in today's world\b/i,
    priority:1
},

{
    id:"overall",
    regex:/^overall\b/i,
    priority:1
},

{
    id:"conclusion",
    regex:/^in conclusion\b/i,
    priority:1
},

{
    id:"manyReasons",
    regex:/^there are many reasons\b/i,
    priority:2
},

{
    id:"manyWays",
    regex:/^there are many ways\b/i,
    priority:2
},

{
    id:"possible",
    regex:/^it is possible to\b/i,
    priority:1
},

{
    id:"clear",
    regex:/^it is clear that\b/i,
    priority:1
},

{
    id:"evident",
    regex:/^it is evident that\b/i,
    priority:1
},

{
    id:"noted",
    regex:/^it should be noted that\b/i,
    priority:2
},

{
    id:"observed",
    regex:/^it can be observed that\b/i,
    priority:2
},

{
    id:"purpose",
    regex:/^the purpose of this\b/i,
    priority:2
},

{
    id:"because",
    regex:/\bdue to the fact that\b/i,
    priority:2
},

{
    id:"orderTo",
    regex:/\bin order to\b/i,
    priority:1
},

{
    id:"therefore",
    regex:/^therefore\b/i,
    priority:1
},

{
    id:"furthermore",
    regex:/^furthermore\b/i,
    priority:1
},

{
    id:"moreover",
    regex:/^moreover\b/i,
    priority:1
},

{
    id:"additionally",
    regex:/^additionally\b/i,
    priority:1
},

{
    id:"finally",
    regex:/^finally\b/i,
    priority:1
}

];



// ------------------------------
// Detect First Pattern
// ------------------------------

function detectPattern(sentence){

    for(const pattern of aiPatterns){

        if(pattern.regex.test(sentence)){

            return pattern;

        }

    }

    return null;

}



// ------------------------------
// Detect All Patterns
// ------------------------------

function detectPatterns(sentence){

    const found=[];

    aiPatterns.forEach(pattern=>{

        if(pattern.regex.test(sentence)){

            found.push(pattern);

        }

    });

    return found;

}



// ------------------------------
// Check AI Style
// ------------------------------

function isAIStyle(sentence){

    return detectPattern(sentence)!==null;

}



// ------------------------------
// Get Pattern ID
// ------------------------------

function getPatternId(sentence){

    const pattern=detectPattern(sentence);

    return pattern ? pattern.id : null;

}