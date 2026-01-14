const additem=()=>
{
    let userinput=document.querySelector("#inp").value
    // create list item
    let listitem=document.createElement("li")
    listitem.textContent=userinput
    // append list item to ul
    let list=document.querySelector("#todo")
    list.appendChild(listitem)
}
let btn=document.querySelector("#btn") // same as document.getElementById
btn.addEventListener("click",additem)
