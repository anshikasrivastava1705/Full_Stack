//Creating a new card using JS

const products = [{
    title: "Duster",
    price: "Rs. 200",
    rating: 4.5
},
{
    title: "Marker",
    price: "Rs. 70",
    rating: 4.1
},
{
    title: "HDMI connector",
    price: "Rs. 900",
    rating: 4.0
},
];

//(1). Create a new element
const newCard = document.createElement("div");

//(2). Set the required content
newCard.className = "card"
newCard.innerHTML = `<img src="https://cloud-computing-lectures-likhilesh-abcdxyz.s3.ap-south-1.amazonaws.com/likhi-laptop.jpg" />
            <div class="product-info">
                <h4>${products[2].title}</h4>
                <p>Price: ${products[2].price}</p>
                <p>Rating: ${products[2].rating}⭐️ </p>
            </div>`;
    //use backticks for the HTML    

//(3). Attach it to DOM tree

    //Part 1: Find the parent element 
    const Parent = document.getElementById("root");

    //Part 2: Push the newly created element inside the parent
    //(append, * appendChild, prepend, insertBefore, ...)
    Parent.appendChild(newCard);