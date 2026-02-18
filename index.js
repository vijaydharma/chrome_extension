//chrome://extensions
let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")

//If you want to clear the local storage
// localStorage.clear()

 //Get from local storage
 const leadsFromLocalStorage = JSON.parse( ( localStorage.getItem("myLeads") ) )

 //if there is leads in local storage, set it to myleads and call render leads
if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}


//Listen for clicks on tabBtn - this will copy the url from Chrome.
tabBtn.addEventListener("click", function() {
       chrome.tabs.query({active: true, currentWindow: true}, function (tabs) {
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
   
})

// Renders the list of urls
function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        //listItems += "<li> <a target= '_blank' href='" + myLeads[i] + "'>" + myLeads[i] + "</li> </a>"
        //The above line can be used with template strings with a backtick `; can separate literals in multiple lines with backtick
        listItems += `<li> 
                            <a target= '_blank' href='${leads[i]}'>
                                ${leads[i]}
                            </a> 
                      </li> `
    }
    ulEl.innerHTML = listItems  
}

//Event listner for delete button; when double clicked clear the localstorage, clear myLeads, 
deleteBtn.addEventListener("dblclick", function (){
    localStorage.clear()
    myLeads = []
    render(myLeads) /* clears out the DOM */
})

//event listner to the input button
inputBtn.addEventListener("click", function() {
    let url = inputEl.value
    //needed to check for https or http to prepend, otherwise does not work
    if (!url.startsWith("http://") && !url.startsWith("https://")){
        url = "https://" + url
    }
    myLeads.push(url)
    inputEl.value = "";

    //Save the myLeads array to Locastorage; but first convert to string, using stringify
    localStorage.setItem("myLeads", JSON.stringify(myLeads))

    //console.log(leadsFromLocalStorage)

    //will display leads in app
    render(myLeads)
})



    