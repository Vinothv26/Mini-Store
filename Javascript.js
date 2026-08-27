let apiLink = "https://fakestoreapi.com/products";

fetch(apiLink)
  .then((response) => {
    return response.json();
  })

  .then((data) => {
let ip = document.querySelector(".ip");
let searchBtn = document.querySelector(".searchBtn");
let apicard = document.querySelector(".apicard");
let lowHigh = document.querySelector(".lowHigh");
let highLow = document.querySelector(".highLow");
let categoryButtons = document.querySelector(".categoryButtons");
let count = document.querySelector(".count");

    // Display Products Function

    function displayProducts(products) {
  apicard.innerHTML = "";

  // Update count
  count.innerText = `Total Products : ${products.length}`;

  products.forEach((product) => {
    let api = document.createElement("div");

    api.innerHTML = `
      <h2>${product.title.slice(0, 20)}...</h2>

      <img src="${product.image}" width="150">

      <h3>${product.category}</h3>

      <p>${product.description.slice(0, 60)}...</p>

      <p>Price: $${product.price}</p>

      <button>View Product</button>
    `;

    apicard.append(api);
  });
}

    // Display all products initially

    displayProducts(data);

    // Search Product

    searchBtn.addEventListener("click", () => {
      let ipdata = ip.value.toLowerCase();

      let filteredData = data.filter((product) => {
        return product.title.toLowerCase().includes(ipdata);
      });

      displayProducts(filteredData);
    });

    // Low → High

    lowHigh.addEventListener("click", () => {
      let sortedData = [...data].sort((a, b) => {
        return a.price - b.price;
      });

      displayProducts(sortedData);
    });

    // High → Low

    highLow.addEventListener("click", () => {
      let sortedData = [...data].sort((a, b) => {
        return b.price - a.price;
      });

      displayProducts(sortedData);
    });

    // Dynamic Category Buttons

    let categories = [
      "All",
      "men's clothing",
      "women's clothing",
      "jewelery",
      "electronics",
    ];

    categories.forEach((category) => {
      let btn = document.createElement("button");

      btn.innerText = category;

      categoryButtons.append(btn);

      btn.addEventListener("click", () => {
        if (category === "All") {
          displayProducts(data);
        } else {
          let filteredData = data.filter((product) => {
            return product.category.toLowerCase() === category.toLowerCase();
          });

          displayProducts(filteredData);
        }
      });
    });
  })

  .catch((error) => {
    console.log("Error =>", error);
  })

  .finally(() => {
    console.log("End");
  });