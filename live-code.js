var mostWordsFound = function(sentences) {
    let maxWords = 0;

    for (let sentence of sentences) {
        let wordCount = sentence.split(" ").length;

        if(wordCount > maxWords) {
            maxWords = wordCount
        }
    }
    return maxWords;
};
sentences = [
"alice and bobo love leetcode", 
"i think so too", 
"this is great thanks very much"
]
 console.log(mostWordsFound(sentences));