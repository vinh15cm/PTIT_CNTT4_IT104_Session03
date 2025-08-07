function hasDuplicateChars(word:string):boolean{
    for (let i = 0; i < word.length; i++) {
        const char = word[i]!;
        if(word.indexOf(char) !== word.lastIndexOf(char)){
            return true;
        }
    }
    return false;
}
function findLongestUniqueWord(sentences:string):string{
    const words = sentences.split(" ");
    let longest ="";
    for(const word of words){
        if(!hasDuplicateChars(word)&&word.length>longest.length){
            longest=word;
        }
    }
    return longest;
}
// test
const input =" hello world apple banana orange pumkin meat chicken";
const result = findLongestUniqueWord(input);
console.log("Tu dai nhat khong co ki tu trung:",result);
