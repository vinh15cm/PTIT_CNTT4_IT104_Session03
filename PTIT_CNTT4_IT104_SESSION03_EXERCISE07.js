function removeDuplicateChars(input) {
    var result = "";
    for (var i = 0; i < input.length; i++) {
        var currentChar = input.charAt(i);
        // kiem tra ki tu da xuar hien trong ket qua thi moi them
        if (result.indexOf(currentChar) === -1) {
            result += currentChar;
        }
    }
    return result;
}
console.log(removeDuplicateChars("banana"));
console.log(removeDuplicateChars("hello world"));
