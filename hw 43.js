let container = document.createElement("div")
document.body.appendChild(container)
// container.style.textAlign="center"


function hello(){
let card = document.createElement("div")
let title = document.createElement("h1")
let age = document.createElement("h4")
let image = document.createElement("img")

card.style.width="200px";
image.style.width="100%"
card.style.background='#8e9178'
card.style.color='white'
card.style.padding='10px'
card.style.display='inline-block'
card.style.marginLeft='20px'


let name = document.createTextNode("trending bag")
let age1 = document.createTextNode("black")
card.style.marginBottom= "32px"
image.src="trendingbag.jpg"


title.appendChild(name)
age.appendChild(age1)
card.appendChild(title)
card.appendChild(age)
card.appendChild(image)

container.appendChild(card)
}

for (let i=0;i<10;i++){
hello()
}
