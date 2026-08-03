async function render() {
    const file = document.getElementById("image-input").files[0];
    const formData = new FormData();
    formData.append("image", file);
    await fetch("/gallary/upload", { method: "POST", body: formData });
    
    loadImages()
}


async function loadImages() {
    const res = await fetch('/gallary/images');
    const images = await res.json();
    
    const container = document.getElementById('image-container-main');
    container.innerHTML = images.map(src => 
        `<img src="${src}" alt="Gallery image" onclick="openLightbox('${src}')">`
    ).join('');
}

// Call on page load
loadImages();

function openLightbox(src) {
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox').style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});