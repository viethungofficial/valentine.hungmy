// Thay đổi nội dung búc thư ở đây
var letterContent = "Em,Vậy là Valentine đầu tiên của hai đứa mình cũng tới rồi. Anh không biết sau này chúng ta sẽ có bao nhiêu mùa Valentine nữa, nhưng anh biết chắc một điều — anh rất trân trọng cái “lần đầu” này. Vì nó không chỉ là một ngày 14/2, mà là dấu mốc của hai người đã chọn bước vào cuộc sống của nhau. Anh thích cách em kể cho anh nghe những chuyện nhỏ xíu trong ngày. Với anh, những điều đó không hề nhỏ. Nó làm anh cảm thấy mình được tin tưởng, được ở trong thế giới của em. Có thể anh không phải người hoàn hảo. Có lúc anh suy nghĩ nhiều, có lúc lo xa. Nhưng tình cảm anh dành cho em là thật lòng và nghiêm túc. Anh không hứa những điều quá lớn lao, chỉ hứa sẽ luôn cố gắng là người khiến em cảm thấy an tâm khi ở cạnh. Valentine đầu tiên này, dù gần hay xa, anh chỉ mong em luôn bình an, cười nhiều và cảm thấy được yêu thương. Cảm ơn em vì đã xuất hiện. Thương em."

// Tốc độ viết chữ. Số càng nhỏ tốc độ càng nhanh. 50 là tốc độ khá phù hợp
durationWrite = 50 

// Hiệu ứng gõ chữ

function effectWrite () {
    var boxLetter = document.querySelector(".letterContent")
    letterContentSplited = letterContent.split("")
    
    letterContentSplited.forEach((val, index) => {
        setTimeout(() => {
            boxLetter.innerHTML += val    
        }, durationWrite* index)
    })
}

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".container").classList.add("active")
    }, 500)
})

var openBtn = document.querySelector(".openBtn")
openBtn.addEventListener("click", () => {
    document.querySelector(".cardValentine").classList.add("active")
    document.querySelector(".container").classList.add("close")
})

var cardValentine = document.querySelector(".cardValentine")

cardValentine.addEventListener("click", () => {
    cardValentine.classList.toggle("open")

    if(cardValentine.className.indexOf("open") != -1) {
        setTimeout(effectWrite, 500)
    } else {
        setTimeout(() => {
            document.querySelector(".letterContent").innerHTML = ""
        }, 1000)
    }
})