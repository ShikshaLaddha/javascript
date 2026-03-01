//stack
let myYoutubename="shikshadotcom";
let anothername=myYoutubename;
console.log(myYoutubename);
console.log(anothername);
anothername="shiksha";
console.log(myYoutubename);
console.log(anothername);

//heap
let user1={
    email:"user@google.com",
    upi:"user@okaxis"
}
let user2=user1;
console.log(user1);
console.log(user2);
user2.email="shiksha@google.com";
console.log(user1);
console.log(user2);
