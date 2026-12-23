// alert("")

//Example 1

let btn=document.getElementById("changeTextButton")
console.log(btn)

btn.addEventListener("click",function(){
    // console.log("clicked")
    // console.log(this)
    let hold=document.getElementById("myParagraph")
    // console.log(hold)
    hold.textContent = "Change ho gaya re"
    console.log(hold)
})

//Example 2

let higlight=document.getElementById("highlightFirstCity")
console.log(higlight)

higlight.addEventListener("click",function(){
    let light=document.getElementById("citiesList")
    light.firstElementChild.className="highlight"
})

//Example 3

document.getElementById ("changeOrder").addEventListener("click",function(){
document.getElementById("coffeeType").innerText="Espresso"})

//Example 4

document.getElementById("addNewItem").addEventListener("click", function(){
    parent-document.getElementById("shoppingList")
let newitem=document.createElement("li")
newitem.textContent="butter"
parent.appendChild(newitem)})

//Example 5

document.getElementById("taskList")


//Example 6

document.getElementById("clickMeButton").addEventListener("click",function(){
    console.log("CLICKED")
    alert("U CLICKED")
})

// Example 7

document.getElementById("teaList").addEventListener("click",function(event){
    let hold=event.target
    hold.className  = "highlight"
    console.log(hold)
})

//Example 8

document.getElementById("feedbackForm").addEventListener("submit",function(e){
    e.preventDefault()
    let data=getElementsByID("feedbackInput").value
    console.log(data)
    document.getElementById("feedbackDisplay").innerText = data
    console.log()
})