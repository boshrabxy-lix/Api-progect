const params = new URLSearchParams(location.search);
let category = params.get("category");
let page = parseInt(params.get("page")) || 1;

const getProducts = async (page) => {
    try {
        const skip = (page - 1) * 12;
        const response = await axios.get(`https://dummyjson.com/products/category/${category}?limit=10&skip=${skip}`);

        if (response.status == 200) {
            return response.data;
        }
        console.log(response.data);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};
getProducts();

const displayProducts = async (Page = 1) => {
    try {
        const result = await getProducts(Page);
        const numberofpages = Math.ceil(result.total / 12);
        const products = result.products.map((product) => {
            return `
   
<div class="col-md-4 col-lg-3 mb-4 mt-4">
     <a href="./details.html?id=${product.id}" class="show-products">
    <div class="card h-100 text-center p-5 ">
     <div class="d-flex justify-content-center align-items-center" style="height:200px;">
        <img src="${product.thumbnail}" 
           class="img-fluid" 
           style="max-height:200px; object-fit:contain;"
           alt="${product.title}">
       </div>

       <div class="card-body d-flex flex-column justify-content-center p-2">
       <h6 class="card-title mb-2 text-info">${product.title}</h6>
       <p class="fw-bold text-primary mb-1">$${product.price}</p>
       <p class="text-warning mb-0">⭐ ${product.rating}</p>
      </div>
        </div>
  </a>
</div>
    `
        }).join(' ');
        document.querySelector(".products .row").innerHTML = products;

        let paginationLink = ``;
        if (Page > 1) {
            paginationLink = `<li class="page-item"><button class="page-link" onclick=displayProducts(${page - 1})>Previous</button></li>`;

        } else {
            paginationLink = `<li class="page-item"><button class="page-link" disabled>Previous</button></li>`;
        }

        for (let i = 1; i <= numberofpages; i++) {
            paginationLink += `<li class="page-item"><button class="page-link "onclick="displayProducts(${i})">${i}</button></li>`;
        }

        paginationLink += ``;
        if (Page > numberofpages) {
            paginationLink += `<li class="page-item"><button class="page-link" onclick=displayProducts(${page + 1})>Next</button></li>`;
        } else {
            paginationLink += `<li class="page-item"><button class="page-link" disabled>Next</button></li>`;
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