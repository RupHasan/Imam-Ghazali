async function render() {
    const thing = document.getElementById("input").files[0];
    document.getElementById("main").innerHTML =
        `<img style="width: 200px" src="${URL.createObjectURL(thing)}">`;

    const formData = new FormData();
    formData.append("image", thing);
    await fetch("upload", { method: "POST", body: formData });
}
