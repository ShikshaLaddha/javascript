const name="shiksha";
const repocount=50;
//console.log(name+repocount);//older way of concatenating,prefer not to use this method
//using template literals
console.log(`My name is ${name} and I have ${repocount} repositories`);//modern way of concatenating using template literals, it is more readable and easier to use.

const gamename=new String("shiksha-PC");//creating a string object using the String constructor, it is not recommended to use this method as it creates an object instead of a primitive string.
console.log(gamename);
console.log(typeof gamename);//it will return object because it is a string object created using the String constructor.

console.log(gamename.__proto__);//it will return the prototype of the string object, which is String.prototype. It contains all the methods and properties of the string object.
console.log(gamename.length);
console.log(gamename.toUpperCase());
console.log(gamename.charAt(2));
console.log(gamename.indexOf('i'));

const newstring=gamename.substring(0,4)
console.log(newstring);
const anotherstring=gamename.slice(-10,4)//indirectlly means(0,4)
console.log(anotherstring);

const newstring1="  shiksha laddha   ";
console.log(newstring1);
console.log(newstring1.trim());

const url="https://shiksha.com/shiksha%20laddha";
console.log(url.replace('%20','-'));
console.log(url.includes('shiksha'));
console.log(gamename.split('-'));



