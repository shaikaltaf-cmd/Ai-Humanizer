// =========================================
// Humanizer AI Dictionary Engine
// Version 1.0
// =========================================

const dictionary = {

"abandon":"leave",
"abbreviate":"shorten",
"abolish":"end",
"absolute":"total",
"accomplish":"achieve",
"accurate":"correct",
"acquire":"get",
"adapt":"adjust",
"adequate":"enough",
"advocate":"support",
"affirm":"confirm",
"aggregate":"total",
"alleviate":"ease",
"allocate":"assign",
"amalgamate":"combine",
"ameliorate":"improve",
"anticipate":"expect",
"apparent":"clear",
"approximately":"about",
"ascertain":"find",
"assess":"check",
"assist":"help",
"attain":"reach",
"augment":"increase",
"authorize":"allow",

"commence":"start",
"comprehend":"understand",
"comprise":"include",
"conceal":"hide",
"conclude":"finish",
"conduct":"do",
"consequently":"so",
"construct":"build",
"contemplate":"consider",
"contribute":"help",
"convey":"show",
"crucial":"important",

"demonstrate":"show",
"determine":"find",
"diminish":"reduce",
"disclose":"reveal",

"eliminate":"remove",
"emphasize":"highlight",
"endeavor":"try",
"enhance":"improve",
"ensure":"make sure",
"enumerate":"list",
"eradicate":"remove",
"establish":"create",
"evaluate":"judge",
"examine":"study",
"execute":"run",
"expedite":"speed up",

"facilitate":"help",

"generate":"create",

"implement":"use",
"indicate":"show",
"initiate":"start",
"investigate":"look into",

"maintain":"keep",
"minimize":"reduce",
"modify":"change",

"numerous":"many",

"objective":"goal",
"obtain":"get",
"optimize":"improve",

"perform":"do",
"possess":"have",
"prioritize":"focus on",
"procure":"get",
"provide":"give",
"purchase":"buy",

"recommend":"suggest",
"require":"need",
"reside":"live",
"retain":"keep",

"subsequently":"later",
"sufficient":"enough",

"terminate":"end",
"therefore":"so",

"utilize":"use",

"furthermore":"",
"moreover":"",
"additionally":"",
"hence":"",
"thus":"",
"in addition":"also",
"in order to":"to",
"due to the fact that":"because",
"for the purpose of":"to",
"at this point in time":"now",
"it is important to":"you should",
"it should be noted that":"",
"it can be observed that":"you can see",
"with regard to":"about",
"with respect to":"about",
"for instance":"for example",
"as a result":"so",
"in conclusion":"finally",
"as previously mentioned":"as mentioned",
"utilization":"use",
"implementation":"use",
"functionality":"feature",
"methodology":"method",
"individuals":"people",
"assistance":"help",
"currently":"now",
"substantial":"large",
"significant":"important",
"beneficial":"helpful",
"commencement":"start"

};


// Preserve Case

function preserveCase(original,replacement){

    if(original===original.toUpperCase()){

        return replacement.toUpperCase();

    }

    if(original[0]===original[0].toUpperCase()){

        return replacement.charAt(0).toUpperCase()+replacement.slice(1);

    }

    return replacement;

}


// Replace Words

function applyDictionary(text){

    for(const word in dictionary){

        const regex = new RegExp("\\b"+word+"\\b","gi");

        text = text.replace(regex,function(match){

            return preserveCase(match,dictionary[word]);

        });

    }

    return text;

}