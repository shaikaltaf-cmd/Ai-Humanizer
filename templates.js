// ==========================================
// Humanizer AI Template Engine
// Version 2.0
// ==========================================



// ------------------------------
// Rewrite Templates
// ------------------------------

const rewriteTemplates = {

important:[

"Keep in mind that",
"One thing to remember is",
"You should know that",
"It's worth remembering that",
"Remember that",
"A good thing to know is"

],



understand:[

"Keep in mind that",
"It's worth knowing that",
"One thing to understand is",
"Remember that",
"You should know that"

],



today:[

"Today",
"Nowadays",
"These days",
"In recent years",
"Right now"

],



overall:[

"",
"In general",
"Looking at everything",
"All things considered",
"On the whole"

],



conclusion:[

"Finally",
"To sum up",
"In the end",
"Overall",
""

],



manyReasons:[

"There are several reasons",
"A few things explain this",
"This happens for several reasons",
"There are quite a few reasons",
"More than one reason explains this"

],



manyWays:[

"There are several ways",
"You can do this in different ways",
"There are many approaches",
"There are plenty of ways",
"There isn't just one way"

],



possible:[

"You can",
"It's possible to",
"One option is to",
"You have the option to",
"You may"

],



clear:[

"It's clear that",
"You can clearly see that",
"Clearly",
"There's no doubt that",
"It becomes clear that"

],



evident:[

"It's obvious that",
"You can see that",
"Clearly",
"It's easy to notice that",
"It becomes obvious that"

],



noted:[

"",
"Keep in mind that",
"Remember that",
"You should know that",
"It's worth noting that"

],



observed:[

"You can see that",
"It's easy to notice that",
"It's clear that",
"Notice that",
""

],



purpose:[

"This is meant to",
"The goal is to",
"This helps",
"This is designed to",
"The idea is to"

],



because:[

"because",
"since",
"as",
"because",
"because"

],



orderTo:[

"to",
"so you can",
"so that you can",
"for",
"to help"

],



therefore:[

"So",
"That's why",
"As a result",
"Because of that",
""

],



furthermore:[

"Also",
"Besides that",
"On top of that",
"In addition",
""

],



moreover:[

"Also",
"Besides",
"What's more",
"Plus",
""

],



additionally:[

"Also",
"Plus",
"In addition",
"Besides",
""

],



finally:[

"Finally",
"Last",
"In the end",
"To finish",
""

]

};



// ------------------------------
// Get Random Template
// ------------------------------

function getTemplate(id){

    const list = rewriteTemplates[id];

    if(!list) return null;

    return list[
        Math.floor(Math.random()*list.length)
    ];

}



// ------------------------------
// Check Template Exists
// ------------------------------

function hasTemplate(id){

    return rewriteTemplates.hasOwnProperty(id);

}



// ------------------------------
// Get All Templates
// ------------------------------

function getTemplates(id){

    return rewriteTemplates[id] || [];

}