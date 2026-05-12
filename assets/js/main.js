const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },
  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});





const getCategories = async () => {
  try {
    const response = await axios.get(`https://dummyjson.com/products/category-list`);
    if (response.status == 200) {
     return response.data;
    }
  } catch (error) {
    console.error("Error fetching categories:", error);
  }
};

const displayCategoriesData = async () => {
  try {
    const result = await getCategories();

    const categories = result.map((category) => {
      return `
     <div class="col-md-4 mb-4">
        <div class="card h-100 text-center bg-dark">
          <div class="card-body py-5 px-5">
            <h2 class=" mb-3 text-capitalize text-info text-opacity-75 mb-2">${category}</h2>
            <a href="Categorie-products.html?category=${category}" class="btn btn-info bg-opacity-25">Show more</a>
            </div>
        </div>
     </div>
    `
    }).join(' ');
    document.querySelector(".categories-row").innerHTML = categories;
  } catch (error) {
    document.querySelector(".errorclass").classList.remove("d-none");
  } finally {
    document.querySelector(".loader").classList.add('d-none');
  }
};

displayCategoriesData();

