const pics = document.querySelectorAll(".pic")
const viewer = document.getElementById("viewer")
const viewImg = document.getElementById("viewImg")
const close = document.getElementById("close")
const music = document.getElementById("music")
const lastPic = document.getElementById("lastPic")
const loveMsg = document.getElementById("loveMsg")
const typeText = document.getElementById("typeText")

let message = `

Wish you many more happy returns of the day Mayiluuu 🦚🌏😘

Intha year unakku nalla irukkum naa kadavul ta sollita maa.
Nee eppavum happy ah irukkanum.
Overthink pannatha.
Tension ahatha.
Stress ah kammi pannu maa ❤️

Ethayavathu yosikkatha.
Naa eppavum un kuda tha iruppa 😘🌏

Unna vittu eppavum poga matta maa 👥💏
Neeum enna thaniya vittutu poidatha entha situation la um 😫😭

Ennala nee illama irukka mudiyathu maa 😔😖

I LOVE YOU ALWAYS MAA & ANY SITUATION 😘💟💕🤎💖🌙

(nee ennoda Mayiluu 🦚
Ammu 😘
Thangoo 🎀
Pattu 😉
Chlm 🌙
Queen 👸
Gold ✨
Diamond 🤞)

En Ulagameyy Nee Thanaa Maa 🌏😘❣💘
`

let i = 0

function typing(){

if(i < message.length){

typeText.innerHTML += message.charAt(i)

i++

setTimeout(typing,40)

}

}

pics.forEach(pic => {

pic.onclick = () => {

viewer.style.display="flex"

viewImg.src = pic.getAttribute("data-full")

music.play()

}

})

close.onclick = () => {

viewer.style.display="none"

}

lastPic.onclick = () => {

loveMsg.style.display="block"

typing()

window.scrollTo({
top:document.body.scrollHeight,
behavior:"smooth"
})

}