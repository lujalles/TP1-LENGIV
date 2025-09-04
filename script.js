document.getElementById("fileInput").addEventListener("change", function(event) {
    const file = event.target.files[0];
    
    if (file && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.createElement("img");
            img.src = e.target.result;
            img.width = 300; // tamaño opcional
            document.getElementById("preview").innerHTML = ""; 
            document.getElementById("preview").appendChild(img);
        }
        reader.readAsDataURL(file);
    } else {
        alert("Por favor seleccioná una imagen válida");
    }
});
