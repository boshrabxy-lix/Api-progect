const params1 = new URLSearchParams(location.search);
let page = parseInt(params1.get("page")) || 1;

let currentSortBy = 'title';
let currentOrder = 'asc';


const getProducts = async (page, sortBy, order) => {
    try {
        const skip = (page - 1) * 12;
        const response = await axios.get(`https://dummyjson.com/products?limit=12&skip=${skip}&sortBy=${sortBy}&order=${order}`);
        if (response.status == 200) {
            return response.data;
        }
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};

const displayProducts = async (page = 1, sortBy = currentSortBy, order = currentOrder) => {
    try {
        const result = await getProducts(page, sortBy, order);
        if (!result) return;

        const numberOfPages = Math.ceil(result.total / 12);
        currentSortBy = sortBy;
        currentOrder = order;

        const products = result.products.map((product) => {
            return `
            <div class="col-md-4 col-lg-3 mb-4 mt-4">
                <div class="show-products h-100">
                <a href="details.html?id=${product.id}" class="text-decoration-none">
                    <div class="card h-100 text-center p-3">
                        <div class="d-flex justify-content-center align-items-center" style="height:200px;">
                            <img src="${product.thumbnail}" class="img-fluid" style="max-height:200px; object-fit:contain;" alt="${product.title}">
                        </div>
                        <div class="card-body d-flex flex-column justify-content-center p-2">
                            <h6 class="card-title mb-2 text-info">${product.title}</h6>
                            <p class="fw-bold text-primary mb-1">$${product.price}</p>
                            <p class="text-warning mb-0">⭐ ${product.rating}</p>
                        </div>
                    </div>
                    </a>
                </div>
            </div>`;
        }).join(' ');

        document.querySelector(".products .row").innerHTML = products;

        let paginationLink = ``;
        if (page > 1) {
            paginationLink += `<li class="page-item"><button class="page-link" onclick="displayProducts(${page -1 },'${currentSortBy}', '${currentOrder}')">Previous</button></li>`;
        } else {
            paginationLink += `<li class="page-item disabled"><button class="page-link">Previous</button></li>`;
        }

        for (let i = 1; i <= numberOfPages; i++) {
            paginationLink += `<li class="page-item ${i === page ? 'active' : ''}">
                <button class="page-link" onclick="displayProducts(${i}, '${currentSortBy}', '${currentOrder}')">${i}</button>
            </li>`;
        }

        paginationLink += ``;
        if (page < numberOfPages) {
            paginationLink += `<li class="page-item"><button class="page-link" onclick="displayProducts(${page + 1} , '${currentSortBy}', '${currentOrder}')">Next</button></li>`;
        } else {
            paginationLink += `<li class="page-item disabled"><button class="page-link">Next</button></li>`;
        }
        document.querySelector(".pagination").innerHTML = paginationLink;

    } catch (error) {
        document.querySelector(".errorclass").classList.remove("d-none");
        console.error(error);
    } finally {
        document.querySelector(".loader").classList.add('d-none');
    }
};
displayProducts(page);



const changeSort = (sortBy, order) => {
    // نرجع للصفحة رقم 1 عند تغيير الترتيب
    displayProducts(1, sortBy, order);
};
