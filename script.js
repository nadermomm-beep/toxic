function downloadVideo(){

let url =
document.getElementById("url").value;

if(url === ""){

alert("حط لينك الفيديو");

return;

}

document.getElementById("result").innerHTML =

`
<p>
اللينك اللي دخلته:
<br><br>
${url}
</p>
`;

}