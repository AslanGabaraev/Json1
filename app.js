let form = document.querySelector("form");
let input = document.querySelector("input");
let b = document.querySelector("b");
let ThemeButton = document.querySelector(".f-button");
let container = document.querySelector(".container");

const wordFromInput = localStorage.getItem('text');
const FormTheme = localStorage.getItem('Theme');

form.addEventListener("submit" ,(el) => {
    el.preventDefault();
    b.textContent = input.value;
    localStorage.setItem('text',input.value)
    input.value = ' ';
})

function Forget()
{
    b.textContent = ' ';
    localStorage.clear();
}
function ThemeChange()
{
    if(container.style.background = 'rgb(66, 62, 62)')
    {
        localStorage.setItem('Theme','WhiteTheme');
        container.style.background = 'white'
        ThemeButton.style.background = 'rgb(66, 62, 62)';
        ThemeButton.style.color = 'white';
    }
    else if(container.style.background = 'white')
    {
        localStorage.setItem('Theme','BlackTheme');
        container.style.background = 'rgb(66, 62, 62)'
        ThemeButton.style.background = 'white';
    }
}