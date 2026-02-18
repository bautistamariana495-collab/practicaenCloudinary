
const CLOUD_NAME = "dekh7505c";
const PRESET = "cloudinary-upload-practice";

const btnUpload = document.getElementById('btnUpload');
const fileInput = document.getElementById('fileInput');
const dropZone= document.getElementById('dropZone');
const preview= document.getElementById('preview');

dropZone.addEventListener('click',()=>{
    fileInput.click();
})

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;

    // Validar que sea imagen
    if (!file.type.startsWith("image/")) {
        alert("Solo se permiten imágenes.");
        fileInput.value = "";
        btnUpload.disabled = true;
        return;
    }

    preview.src=URL.createObjectURL(file);
    preview.style.display='block';
    btnUpload.disabled=false;

})

//subir a cloudinary
btnUpload.addEventListener('click', () => {
    const file = fileInput.files[0];

    
    if (!file) {
        alert("Selecciona una imagen primero.");
        return;
    }

    btnUpload.disabled = true;
    dropZone.classList.add("loading");
    btnUpload.textContent = "Subiendo imagen...";

    
    // Preparar el cuerpo de la petición (FormData)
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', PRESET);

    // Iniciar petición Fetch
    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(response=>response.json())
    .then(data => {
        // Mostrar imagen final 
        preview.src = data.secure_url;
        alert("Imagen subida con éxito!");
    })
    .catch(error => {
        console.error(error);
        alert("Error al subir la imagen")
    })
    .finally(() => {
        btnUpload.disabled = false;
        btnUpload.textContent="Subir a clodinary"
        dropZone.classList.remove("loading");
    });
});