var firstName = "john";
var lastName = "doe";
// ham viet hoa chu cai dau
var capitalize = function (str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
};
// kiem tra va viet hoa neu can
firstName = capitalize(firstName);
lastName = capitalize(lastName);
// ghep thanh fullName
var fullName = "".concat(firstName, " ").concat(lastName);
console.log(fullName);
