//By default all the sections will hidden

let first = document.querySelector("#first");
let second = document.querySelector("#second");
let third = document.querySelector("#third");
let one = document.querySelector("#one");
let two = document.querySelector("#two");
let three = document.querySelector("#three");

first.addEventListener("click", () => {
    first.classList.add("active");
    second.classList.remove("active");
    third.classList.remove("active");
    one.style.display = "flex";
    two.style.display = "none";
    three.style.display = "none";
})
second.addEventListener("click", () => {
    second.classList.add("active");
    first.classList.remove("active");
    third.classList.remove("active");
    two.style.display = "flex";
    one.style.display = "none";
    three.style.display = "none";
})
third.addEventListener("click", () => {
    third.classList.add("active");
    second.classList.remove("active");
    first.classList.remove("active");
    three.style.display = "flex";
    two.style.display = "none";
    one.style.display = "none";
})

first.click();