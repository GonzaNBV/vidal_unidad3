document.addEventListener('DOMContentLoaded', async () => {
    const editForm = document.getElementById('edit-form');
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        window.location.href = '/';
        return;
    }

    const nameInput = document.getElementById('edit-name');
    const priceInput = document.getElementById('edit-price');
    const descriptionInput = document.getElementById('edit-description');
    const categoryInput = document.getElementById('edit-category');
    const stockInput = document.getElementById('edit-stock');
    const tipoInput = document.getElementById('edit-tipo');

    try {
        const response = await fetch(`/api/products/${productId}`);
        const product = await response.json();
        
        nameInput.value = product.name;
        priceInput.value = product.price;
        descriptionInput.value = product.description;
        categoryInput.value = product.category;
        stockInput.value = product.stock;
        tipoInput.value = product.tipo;
    } catch (error) {
        console.error('Error al cargar datos del producto:', error);
    }

    editForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const updatedProduct = {
            name: nameInput.value,
            price: priceInput.value,
            description: descriptionInput.value,
            category: categoryInput.value,
            stock: stockInput.value,
            tipo: tipoInput.value,
        };

        try {
            await fetch(`/api/products/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProduct)
            });
            window.location.href = `/product-detail.html?id=${productId}`;
        } catch (error) {
            console.error('Error al actualizar el producto:', error);
        }
    });
});