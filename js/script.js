console.log('Tienda Hotmart cargada correctamente');

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        console.log('Botón de compra clicado');
    });
});