// making object using constructor function 
// we used PascalCasing which shows that this is constructor func nto normal function
function Person(fname,lname,contact){
    this.fname = fname;
    this.lname  = lname;
    this.contact = contact;

    this.getName= function() {
        console.log(this.fname,this.lname,this.contact);
    }
}
const person1 = new Person("piyush","garg",88);