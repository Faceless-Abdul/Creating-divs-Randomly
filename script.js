var main = document.querySelector("main")
var btn = document.querySelector("button")
var del = document.querySelector("#del")
var dele = document.querySelector("#delete")

var divs = []
btn.addEventListener("click",function(){
var div = document.createElement("div")
    div.style.height = "60px"
    div.style.width = "60px"
    div.style.backgroundColor = "white"
    
    var x = Math.random()*101
    var y = Math.random()*101
    var r = Math.random()*360
    var c1 = Math.floor(Math.random()*256)
    var c2 = Math.floor(Math.random()*256)
    var c3 = Math.floor(Math.random()*256)
    div.style.position = "absolute"
    div.style.top = y+'%'
    div.style.left = x+'%'
    div.style.rotate = r+'deg'
    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    main.appendChild(div)
    divs.push(div)


del.addEventListener("click",function(){
    main.removeChild(div)
})

})