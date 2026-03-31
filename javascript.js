let a= document.getElementsById("heading");
a.innerHTML= "Heading Changed";
setTimeout(function() {
    a.innerHTML = "2 seconds have passed.";
}, 2000);