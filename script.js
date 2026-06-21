const products = [

{
name:"Kuppaimeani Soap",
price:"₹95",
desc:"110g herbal soap"
},

{
name:"Aloe Vera Soap",
price:"₹95",
desc:"Natural herbal soap"
},

{
name:"Coffee Soap",
price:"₹95",
desc:"Coffee skincare soap"
},

{
name:"Multani Mitti Soap",
price:"₹95",
desc:"Deep cleansing"
},

{
name:"Herbal Shampoo",
price:"₹250",
desc:"500ml natural shampoo"
},

{
name:"Herbal Conditioner",
price:"₹150",
desc:"Smooth hair care"
},

{
name:"Hair Oil",
price:"₹275",
desc:"Traditional herbal oil"
},

{
name:"Beetroot Lip Balm",
price:"₹70",
desc:"Natural lip care"
},

{
name:"Coffee Lip Balm",
price:"₹70",
desc:"Soft lips"
},

{
name:"Aloe Face Gel",
price:"₹120",
desc:"Hydrating face gel"
}

];


const productGrid =
document.getElementById(
"productGrid"
);


products.forEach((product)=>{

productGrid.innerHTML +=

`
<div class="card">

<h3>${product.name}</h3>

<p>${product.desc}</p>

<div class="notice">

✨ Minimum order:
4 products

</div>

<div class="price">

${product.price}

</div>

<button onclick="
addCart(
'${product.name}'
)
">

Add to Cart

</button>

</div>

`;

});


function addCart(name){

alert(
name +
" added to cart!"
);

}
