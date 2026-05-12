const params = new URLSearchParams(location.search);
const productId = params.get("id");

const getProducts = async () => {
  if (!productId) {
    throw new Error("Product ID is missing in URL");
  }
  const response = await axios.get(`https://dummyjson.com/products/${productId}`);
  return response.data;
}

const displayproductData = async () => {
  try {
    const data = await getProducts();
    document.querySelector(".product-images").src = data.images[0];
    const thumbnails = document.querySelectorAll(".thumbnail");
    if (data.images[0]) thumbnails[0].src = data.images[0];
    if (data.images[1]) thumbnails[1].src = data.images[1];
    if (data.images[2]) thumbnails[2].src = data.images[2];
    else (src = '');

    document.querySelector(".product-title").textContent = data.title;
    document.querySelector(".product-rating").textContent = data.rating;
    document.querySelector(".product-description").textContent = data.description;
    document.querySelector(".product-price").textContent = data.price + "$";
    document.querySelector(".product-stock").textContent = " stock: " + data.stock;

    ProductReviews(data.reviews);

  } catch (error) {
    document.querySelector(".errorclass").classList.remove("d-none");
    console.error(error);
  } finally {
    document.querySelector(".loader").classList.add('d-none');

  }
}



const ProductReviews = async (reviewsData) => {
  try {
    const show = document.querySelector(".Testimonials .row");
    if (!show) return;

    if (!reviewsData || reviewsData.length == 0) {
      show.innerHTML = "<p class='text-center text-light'>No reviews available</p>";
      return;
    }

    const testimonial = reviewsData.map((item) => {
      const stars = '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating);
      return `
        <div class="col-md-4 mb-4">
            <div class="card h-100 border-0 shadow-sm">
                <div class="card-body py-4 mt-2 text-center">
                      <div class="d-flex justify-content-center mb-4">
                          <img src="https://i.pravatar.cc/150?u=${item.reviewerEmail}"
                               class="rounded-circle shadow-1-strong" width="100" height="100" />
                       </div>
                       <h5 class="font-weight-bold text-info">${item.reviewerName}</h5>
                      <h6 class="font-weight-bold my-3 text-muted text-primary">Verified Buyer</h6>
                      <ul class="list-unstyled d-flex justify-content-center text-info">
                          ${stars}
                      </ul>
                      <p class="mb-2">
                          <i class="fas fa-quote-left pe-2 text-primary"></i>
                          ${item.comment}
                      </p>
                </div>
            </div>
         </div>
        `
    }).join("");
  show.innerHTML = testimonial;
  } catch (error) {
    document.querySelector(".errorclass").classList.remove("d-none");
    console.error(error);
  } finally {
    document.querySelector(".loader").classList.add('d-none');
  }
};
displayproductData();
