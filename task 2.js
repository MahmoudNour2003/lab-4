let imagesArr = [
    { src: 'img1.jpg', desc: 'The Potato Eaters' },
    { src: 'img2.jpg', desc: 'Self-Portrait as a Painter' },
    { src: 'img3.jpg', desc: 'The Sower' }
];
let currentIndex = 0;
let imagesDiv = document.querySelector('.images');
displayImage(currentIndex);
function displayImage(index) {
    imagesDiv.innerHTML = '';
    let img = document.createElement('img');
    img.setAttribute('src', imagesArr[index].src);
    img.setAttribute('alt', imagesArr[index].desc);
    img.setAttribute('width', '600');
    img.setAttribute('height', '400');
    imagesDiv.appendChild(img);
    let desc = document.createElement('p');
    desc.textContent = imagesArr[index].desc;
    imagesDiv.appendChild(desc);
}
function prev() {
    currentIndex = (currentIndex - 1 + imagesArr.length) % imagesArr.length;
    displayImage(currentIndex);
}
function next() {
    currentIndex = (currentIndex + 1) % imagesArr.length;
    displayImage(currentIndex);
}