document.addEventListener('DOMContentLoaded', () => {
    const productList = document.getElementById('product-list');
    const createForm = document.getElementById('create-form');
    const toggleFormBtn = document.getElementById('toggle-form-btn');
    const formContainer = document.querySelector('.form-container');

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products');
            const products = await response.json();
            
            productList.innerHTML = '';
            products.forEach(product => {
                const row = document.createElement('tr');
                row.style.cursor = 'pointer';
                row.onclick = () => {
                    window.location.href = `/product-detail.html?id=${product._id}`;
                };
                
                row.innerHTML = `
                    <td>${product._id}</td>
                    <td><strong>${product.name}</strong></td>
                    <td>${product.category}</td>
                    <td>${product.tipo}</td>
                    <td>$${product.price.toLocaleString()}</td>
                `;
                productList.appendChild(row);
            });
        } catch (error) {
            console.error('Error al cargar productos:', error);
        }
    };

    toggleFormBtn.addEventListener('click', () => {
        formContainer.classList.toggle('hidden');
    });

    createForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const newProduct = {
            name: document.getElementById('name').value,
            price: document.getElementById('price').value,
            description: document.getElementById('description').value,
            category: document.getElementById('category').value,
            stock: document.getElementById('stock').value,
            tipo: document.getElementById('tipo').value,
        };

        try {
            await fetch('/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProduct)
            });
            createForm.reset();
            formContainer.classList.add('hidden');
            fetchProducts();
        } catch (error) {
            console.error('Error al crear producto:', error);
        }
    });

    fetchProducts();
});