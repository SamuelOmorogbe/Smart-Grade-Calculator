const form = document.querySelector('form')
const message = document.getElementById('text1')
const num = document.getElementById('num')
const text2 = document.getElementById('text2')
const text3 = document.getElementById('text3')
const text4 = document.getElementById('text4')
const resetBtn = document.getElementById('but2')
const name1 = document.getElementById('name')

form.addEventListener('submit', function(event){
    event.preventDefault()

    let name = document.getElementById('name').value
    let score = Number(document.getElementById('num').value) 

    if(Number.isNaN(score)){
        message.textContent = 'Please enter a valid number'
        message.style.color = '#d62839'
        num.style.borderColor = '#d62839'
    }else if(!Number.isInteger(score)){
        message.textContent = 'Please enter a whole number'
        message.style.color = '#d62839'
        num.style.borderColor = '#d62839'
    }else if(score >= 70 && score <= 100){
        text2.textContent = 'A'
        text2.style.color = '#17803d'
        text2.style.backgroundColor = '#e3f6ea'
        text3.textContent = name + ' got an A'
        text4.textContent = score + ' out of 100. Outstanding work.'
    }else if(score >= 60 && score < 70){
        text2.textContent = 'B'
        text2.style.color = '#17803d'
        text2.style.backgroundColor = '#e3f6ea'
        text3.textContent = name + ' got a B'
        text4.textContent = score + ' out of 100. Good job, keep it up.'
    }else if(score >= 50 && score < 60){
        text2.textContent = 'C'
        text2.style.color = '#2f5bea'
        text2.style.backgroundColor = '#e4ebfd'
        text3.textContent = name + ' got a C'
        text4.textContent = score + ' out of 100. A solid pass. A little more practice will lift it.'
    }else if(score >= 45 && score < 50){
        text2.textContent = 'D'
        text2.style.color = '#b45309'
        text2.style.backgroundColor = '#fdf0d5'
        text3.textContent = name + ' got a D'
        text4.textContent = score + ' out of 100. Passed, but there is room to improve.'
    }else if(score >= 40 && score < 44){
        text2.textContent = 'E'
        text2.style.color = '#b45309'
        text2.style.backgroundColor = '#fdf0d5'
        text3.textContent = name + ' got an E'
        text4.textContent = score + ' out of 100. Just about a pass. More practice needed.'
    }else if(score >= 0 && score < 40){
        text2.textContent = 'F'
        text2.style.color = '#d62839'
        text2.style.backgroundColor = '#fde4e7'
        text3.textContent = name + ' got an F'
        text4.textContent = score + ' out of 100. Failed. More effort is needed.'
    }else{
        message.textContent = 'Invalid score. Please enter a number between 0 and 100.'
        message.style.color = 'red'
        num.style.borderColor = 'red'
    }
})
resetBtn.addEventListener('click', function () {
                         
    text2.textContent = '-'
    text2.style.backgroundColor = ''
    text2.style.color = ''
    text3.textContent = 'No result yet'
    text4.textContent = 'Enter a name and score, then press calculate grade.'
    name1.focus()
    message.textContent = ''
    num.style.borderColor = ''
})

num.addEventListener('input', function () {
    message.textContent = ''
    num.style.borderColor = ''
})
// const nam = document.getElementById('name')
// const input = document.getElementById('num')
// const bot = document.getElementById('but')

// bot.addEventListener('click', function(event){
//     event.preventDefault();
   

//     const num = Number(input.value)

//     if(input.value.trim() === ""){
//         console.log('please enter a number')
//     }
//     else if(Number.isNaN(num)){
//         console.log("please enter a valid number")
//     }
//     else if(!Number.isInteger(num)){
//         console.log("please enter a whole number")
//     }
//     else if(num >= 70 && num <= 100){
//         console.log(nam.value + " got A")
//     }
//     else if(num >= 60 && num < 70){
//         console.log(nam.value + " got B")
//     }
//     else if(num >= 59 && num < 60){
//         console.log(nam.value + " got C")
//     }
//     else if(num >= 49 && num < 59){
//         console.log(nam.value + " got D")
//     }
//     else if(num >= 39 && num < 49){
//         console.log(nam.value + " got E")
//     }
//     else if(num >= 0 && num < 39){
//         console.log(nam.value + " got F")
//     }
//     else{
//         console.log("invalid grade")
//     }
//      nam.value = ""
//     input.value = ""
// })
