var colors = ["#2984a8ff","#1ee0b6ff" ,"#e07612ff", "#e71f54ff"];
var index = 0;
function ubahBackground(){
    document.body.style.backgroundColor = colors[index];
    index++;

    if(index>= colors.length){
        index =0;
    }
}