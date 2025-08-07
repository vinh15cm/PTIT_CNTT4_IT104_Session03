function removeDuplicateChars(input:string): string{
    let result="";
    for (let i = 0; i < input.length; i++) {
        const currentChar= input.charAt(i);
        // kiem tra ki tu da xuar hien trong ket qua thi moi them
        if(result.indexOf(currentChar)===-1){
            result += currentChar;
        }
    }
    return result;
    
}
console.log(removeDuplicateChars("banana"));
console.log(removeDuplicateChars("hello world"));

