//prototype
const p1={
    fname:"mandavi",
    lname:"bansal",
    getFullname(){
        return `${this.fname} ${this.lname}`;
    },
};
const p2=Object.create(p1);

p2.__proto__.fname="hack";
console.log("p1 after is:",p1.fname); 