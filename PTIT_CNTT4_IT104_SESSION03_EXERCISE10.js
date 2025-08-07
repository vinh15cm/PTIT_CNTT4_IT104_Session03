function hasDuplicateChars(word) {
    for (var i = 0; i < word.length; i++) {
        var char = word[i];
        if (word.indexOf(char) !== word.lastIndexOf(char)) {
            return true;
        }
    }
    return false;
}
function findLongestUniqueWord(sentences) {
    var words = sentences.split(" ");
    var longest = "";
    for (var _i = 0, words_1 = words; _i < words_1.length; _i++) {
        var word = words_1[_i];
        if (!hasDuplicateChars(word) && word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
// test
var input = " hello world apple banana orange pumkin meat chicken";
var result = findLongestUniqueWord(input);
console.log("Tu dai nhat khong co ki tu trung:", result);
