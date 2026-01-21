document.addEventListener("copy", (e) => {
e.preventDefault();
Swal.fire({
    title: 'No No do not copy my text!',
    text: 'You cannot copy content from this page.',
    icon: 'warning',
    confirmButtonText: 'OK'
})
});


document.getElementById("heading").addEventListener("mouseover", () => {
Swal.fire({
    title: 'Hey there!',
    text: 'Welcome to my page!',
    icon: 'info',
    confirmButtonText: 'Thanks!'
})
});

let img = document.getElementById("image");
img.addEventListener("mouseover", () => {
    img.src = "./images/park.jpeg";
});

img.addEventListener("mouseout", () => {
    img.src = "./images/trees.jpeg";
});

document.getElementById("goodBye").addEventListener("mouseout", () => {
Swal.fire({
    title: 'Goodbye!',
    text: 'You moved away!',
    icon: 'info',
    confirmButtonText: 'See you!'
})
});