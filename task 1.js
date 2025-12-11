let img =document.createElement('img');
img.setAttribute('src', 'wellpaper.jpg');
img.setAttribute('alt', 'Beautiful Landscape');
img.setAttribute('width', '600');
img.setAttribute('height', '400');  
let image = document.getElementById('image');

console.log(image.childNodes);
function appChild(){
    image.appendChild(img);
    alert("number of child nodes: " + image.childNodes.length);
}
function insBefore(){
    image.insertBefore(img , image.firstChild);
    alert("number of child nodes: " + image.childNodes.length);
}
function remImage(){
    image.removeChild(img);
    alert("number of child nodes: " + image.childNodes.length);
}

