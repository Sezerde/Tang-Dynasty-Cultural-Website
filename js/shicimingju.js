var arr = ["大漠孤烟直，长河落日圆。 (王维)","春江潮水连海平，海上明月共潮生。(张若虚) ","平生不解藏人善，到处逢人说项斯。 (杨敬之) ","商女不知亡国恨，隔江犹唱后庭花。(杜牧)","鸟宿池边树，僧敲月下门。(贾岛)","苦恨年年压金线,为他人作嫁衣裳。(秦韬玉)","庄生晓梦迷蝴蝶，望帝春心托杜鹃。 (李商隐) ","莫道桑榆晚，为霞尚满天。 (刘禹锡)","东风不与周郎便，铜雀春深锁二乔。 (杜牧)","千呼万唤始出来，犹抱琵琵半遮面。 (白居易)","沉舟侧畔千帆过,病树前头万木春。(刘禹锡) ","嫦娥应悔偷灵药，碧海青天夜夜心。 (李商隐) ","前不见古人，后不见来者。(陈子昂)","借问酒家何处有,牧童遥指杏花村。(杜牧)","相见时难别亦难，东风无力百花残。(李商隐)","野火烧不尽，春风吹又生。(白居易)","长风破浪会有时，直挂云帆济沧海。(李白)"]
document.onclick = function(x){ 
    var span = document.createElement("span")

    span.style.left = x.clientX + "px"
    span.style.top = x.clientY + "px"
    span.innerHTML = arr[Math.floor(Math.random()*arr.length)]

    setTimeout(function(){
        span.style.opacity = "1"
        span.style.transform = "translateY(-100px)"
    },100)
    setTimeout(function(){
        span.style.opacity = "0"
        span.style.transform = "translateY(-230px)"
    },1500)

    var chi = document.getElementsByClassName("span")
    for(var i = 0;i<chi.length;i++){
        if(chi[i].style.opacity === "0"){
            document.body.removeChild(chi[i])
        }
    }
    document.body.appendChild(span)
}