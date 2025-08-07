document.addEventListener('DOMContentLoaded', async () => {
    const detailCard = document.getElementById('product-detail-card');
    const actionsContainer = document.getElementById('detail-actions');
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        window.location.href = '/';
        return;
    }

    try {
        const response = await fetch(`/api/products/${productId}`);
        if (!response.ok) throw new Error('Producto no encontrado');
        
        const product = await response.json();
        
        detailCard.innerHTML = `
            <div class="detail-row">
                <span class="detail-label">ID:</span>
                <span class="detail-value"><strong>${product._id}</strong></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">PRODUCTO:</span>
                <span class="detail-value"><strong>${product.name}</strong></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">DESCRIPCIÓN:</span>
                <span class="detail-value">${product.description}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">CATEGORÍA:</span>
                <span class="detail-value">${product.category.toUpperCase()}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">CLASE:</span>
                <span class="detail-value">${product.tipo}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">STOCK:</span>
                <span class="detail-value">${product.stock}</span>
            </div>
            <div class="detail-row price-row">
                <span class="detail-label">PRECIO:</span>
                <span class="detail-value price-value">$${product.price.toLocaleString()}</span>
            </div>
        `;

        actionsContainer.innerHTML = `
            <button class="btn-edit" id="edit-btn">EDITAR</button>
            <button class="btn-delete" id="delete-btn">ELIMINAR</button>
        `;

        document.getElementById('edit-btn').addEventListener('click', () => {
            window.location.href = `/edit.html?id=${productId}`;
        });

        document.getElementById('delete-btn').addEventListener('click', async () => {
            if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
                try {
                    await fetch(`/api/products/${productId}`, { method: 'DELETE' });
                    alert('Producto eliminado exitosamente.');
                    window.location.href = '/';
                } catch (error) {
                    console.error('Error al eliminar producto:', error);
                    alert('No se pudo eliminar el producto.');
                }
            }
        });

    } catch (error) {
        detailCard.innerHTML = `<p class="error-message">${error.message}</p>`;
    }
});