const api ="https://hp-api.onrender.com/api/characters"
const grid = document.getElementById("grid")


const data = fetch(api)
data 
.then((val) => {
    let ans = val.json()
    return ans
    
})
.then((finaldata) => {
    // console.log(finaldata);
    

    for(let item of finaldata)
        {

         let card = document.createElement("div")
         card.setAttribute("id","card")
         let image = document.createElement("img")
         image.setAttribute("id","image")
         let name = document.createElement("p")
         name.setAttribute("id","name")
         image.src = item.image || "https://imgs.search.brave.com/3OKvQdYqsO9-Sa8lLL8cxUg6ngDUCEfvBYp8sTrddS8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5oYXJyeXBvdHRl/cmZhbnpvbmUuY29t/L2hhcnJ5LXBvdHRl/ci1waGlsb3NvcGhl/cnMtc3RvbmUtcG9y/dHJhaXQtNi5qcGc"
         name.innerText = item.name

         card.appendChild(image)
         card.appendChild(name)

         grid.appendChild(card)
    }
}) 