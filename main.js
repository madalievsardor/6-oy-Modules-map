import products from "./script.js"
let cards = document.querySelector(".cards")
let input = document.querySelector("input")
let select = document.querySelector("select")
function renderProduct(list) {
    cards.innerHTML = ""
    list.map((item) => {
        let div = document.createElement("div")
        div.className = "flex flex-wrap items-center justify-between"
    div.innerHTML = `
      <div class="card bg-base-200 w-80 shadow-md hover:shadow-lg transition duration-200">
        <figure>
          <img
            src="${item.image}"
            class="h-56 w-full object-cover"
            alt="${item.title}" />
        </figure>
        <div class="card-body">
          <h2 class="card-title text-lg font-semibold">${item.title}</h2>
          <div class="flex justify-between items-center text-sm opacity-80 mb-2 py-2">
            <p class="font-semibold"><span class="text-primary">Category:</span> <span class="text-warning">${item.category}</span></p>
            <p class="text-end font-semibold"><span class=" text-primary">Price:</span><span class="text-warning"> $${item.price}</span></p>
          </div>
          <p class="text-sm text-base-content/90">${item.description.slice(0, 38)}...</p>
          <div class="card-actions justify-end mt-2">
            <button class="btn btn-primary btn-md">Buy Now</button>
          </div>
        </div>
      </div>
    `;
        cards.append(div)
    })
}

// function filterProducts() {
//   const textValue = input.value.trim().toLowerCase()
//   const selectValue = select.value.toLowerCase()

//   const filtered = products.filter(item => {
//     const byText = item.title.toLowerCase().includes(textValue)
//     const byCategory =
//       selectValue === "all" || item.category.toLowerCase() === selectValue
//     return byText && byCategory
//   })

//   renderProduct(filtered)
// }

// input.addEventListener("input", filterProducts)
// select.addEventListener("change", filterProducts)
renderProduct(products)