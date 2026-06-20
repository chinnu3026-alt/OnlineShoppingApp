let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

function addToCart(name, price){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart ✅");
}

function updateCartCount()
{
    let count = cart.length;

    let cartElement = document.getElementById("cart-count");

    if(cartElement)
    {
        cartElement.innerText = count;
    }
}

function searchProducts()
{
    let input =
    document.getElementById("search").value.toLowerCase();

    let products =
    document.getElementsByClassName("product-card");

    for(let i = 0; i < products.length; i++)
    {
        let name =
        products[i].getElementsByTagName("h2")[0]
        .innerText.toLowerCase();

        if(name.includes(input))
        {
            products[i].style.display = "block";
        }
        else
        {
            products[i].style.display = "none";
        }
    }
}