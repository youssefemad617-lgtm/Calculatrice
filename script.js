let board = document.getElementById('board')
let numOfbrackets = 0
 function EnterInf(info){
    if(board.innerHTML === "error" || board.innerHTML === "undefined"){
        board.innerHTML = ""
    }
    board.innerHTML += info
}
function OpenParenthese(){
     if(board.innerHTML === "error" || board.innerHTML === "undefined"){
        board.innerHTML = ""
    }
    if(board.innerHTML !== ""){
        board.innerHTML += '*('
    }else{
        board.innerHTML += '('
    }
    numOfbrackets++
}
function CloseParenthese(){
     if(board.innerHTML === "error" || board.innerHTML === "undefined"){
        board.innerHTML = ""
     }else if(numOfbrackets > 0){
        numOfbrackets--
        board.innerHTML += ')'
     }
}
function forPi(){
    π = Math.PI
    if(board.innerHTML === "error" || board.innerHTML === "undefined"){
        board.innerHTML = 'π'
    }else if(board.innerHTML !== "" & board.innerHTML !== "("){
        board.innerHTML += '*π'
    }else{
        board.innerHTML += 'π'
    }
       
}
function ClearInf(){
    board.innerHTML = ""
    if(board.innerHTML.length <= 12){
        board.style.height = "65px"
    }
}
function OperateInf(){
    board.innerHTML = board.innerHTML.replace( "X", "*")
    board.innerHTML = board.innerHTML.replace( "%", "/100")
    board.innerHTML = board.innerHTML.replace( "^", "**")

    try{board.innerHTML = eval(board.innerHTML)
        // console.log(board.innerHTML)
        // console.log(board.innerHTML * 1e12)
        // console.log(Math.round(board.innerHTML * 1e12))
        board.innerHTML = Math.round(board.innerHTML * 1e15) / 1e15
        // let string = board.innerHTML.toString()
        // let result = string.split('.')[1].length
        // let puiss = 10 ** (result -1)
        // board.innerHTML = Math.trunc(board.innerHTML * puiss) / puiss
    }
    catch (error) {board.innerHTML = "error"}
    if(board.innerHTML === "NaN" || board.innerHTML === "-Infinity" || board.innerHTML === "Infinity" || board.innerHTML > Number.MAX_SAFE_INTEGER){
        board.innerHTML = "error"
    }
}
// let x = 0.2 + 0.4
// console.log(x)
// let y = x.toString()
// // let result = y.split('.')[0].length
// let r = y.split('.')[1].length
// console.log(r)
// let res = 10 ** (r-1)
// console.log(Math.trunc(x * res) / res)

function DelInf(){
    if(board.innerHTML === "error" || board.innerHTML === "undefined"){
        board.innerHTML = ""
    }else{
        board.innerHTML = board.innerHTML.slice(0 , -1)
    }
}
function overflow(){
    if(board.innerHTML.length > 13){
        board.style.height = "80px"
    }else if(board.innerHTML.length <= 13){
        board.style.height = "65px"
    }else if(board.innerHTML === "error" || board.innerHTML === "undefined"){
        board.style.height = "65px"
    }
}
// let x = "9007199254740991"
// console.log(x.length)
 
// let n = [10 , 20 , 30 , 35]
// let NF = n.reduce( function(acc , current , index , arr) {
//     return acc 
// })
// console.log(NF)