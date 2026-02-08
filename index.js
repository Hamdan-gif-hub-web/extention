let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const clear = document.getElementById("Clear");
let btntab = document.getElementById("btn-tab")


    btntab.addEventListener("click", function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            myLeads.push(tabs[0].url)
            localStorage.setItem("myLeads", JSON.stringify(myLeads))
            render(myLeads)
        })
    })





let hamdanurthebest = JSON.parse( localStorage.getItem("myLeads"))
console.log(hamdanurthebest)

if(hamdanurthebest){
    myLeads = hamdanurthebest
    render(myLeads)
}
function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        // Wrap the lead in an anchor tag (<a>) inside the <li>
        // Can you make the link open in a new tab?
        listItems += `
  <li>
    <a target="_blank" href="${leads[i]}">${leads[i]}</a>
  </li>
`
 }
    ulEl.innerHTML = listItems  
}
clear.addEventListener("dblclick", function(){
    console.log("Deleted")
   localStorage.clear()
   myLeads = []
    render(myLeads)
  
})
inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    
    localStorage.setItem("myLeads",JSON.stringify(myLeads) )
    
    
    
    render(myLeads)
    console.log(localStorage.getItem("myLeads"))
})

