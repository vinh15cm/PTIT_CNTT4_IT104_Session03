let firstName:string="john";
let lastName:string="doe";
// ham viet hoa chu cai dau
const capitalize = (str:string):string=>{
    return str.charAt(0).toUpperCase()+str.slice(1);
};
// kiem tra va viet hoa neu can
firstName = capitalize(firstName)
lastName = capitalize(lastName);
// ghep thanh fullName
let fullName:string=`${firstName} ${lastName}`;
console.log(fullName);
