const products = [
    {
      id: 1,
      title: "Wireless Mouse",
      price: 25,
      category: "Electronics",
      stock: 120,
      rating: 4.5,
      brand: "Logitech",
      isAvailable: true,
      image: "https://picsum.photos/id/101/300/300"
    },
    {
      id: 2,
      title: "Mechanical Keyboard",
      price: 85,
      category: "Electronics",
      stock: 60,
      rating: 4.8,
      brand: "Redragon",
      isAvailable: true,
      image: "https://picsum.photos/id/102/300/300"
    },
    {
      id: 3,
      title: "Gaming Headset",
      price: 70,
      category: "Electronics",
      stock: 45,
      rating: 4.6,
      brand: "HyperX",
      isAvailable: true,
      image: "https://picsum.photos/id/103/300/300"
    },
    {
      id: 4,
      title: "USB-C Cable",
      price: 10,
      category: "Accessories",
      stock: 300,
      rating: 4.3,
      brand: "Baseus",
      isAvailable: true,
      image: "https://picsum.photos/id/104/300/300"
    },
 
  
    {
      id: 6,
      title: "Smart Watch",
      price: 120,
      category: "Electronics",
      stock: 35,
      rating: 4.4,
      brand: "Samsung",
      isAvailable: true,
      image: "https://picsum.photos/id/106/300/300"
    },
    {
      id: 7,
      title: "Bluetooth Speaker",
      price: 55,
      category: "Electronics",
      stock: 90,
      rating: 4.6,
      brand: "JBL",
      isAvailable: true,
      image: "https://picsum.photos/id/107/300/300"
    },
    {
      id: 8,
      title: "Laptop Stand",
      price: 30,
      category: "Accessories",
      stock: 150,
      rating: 4.2,
      brand: "Ugreen",
      isAvailable: true,
      image: "https://picsum.photos/id/108/300/300"
    },
    {
      id: 9,
      title: "Webcam HD",
      price: 50,
      category: "Electronics",
      stock: 40,
      rating: 4.1,
      brand: "A4Tech",
      isAvailable: true,
      image: "https://picsum.photos/id/109/300/300"
    },
    {
      id: 10,
      title: "Monitor 24 inch",
      price: 180,
      category: "Electronics",
      stock: 25,
      rating: 4.7,
      brand: "LG",
      isAvailable: true,
      image: "https://picsum.photos/id/110/300/300"
    },
    // 21–50 (same structure)
  ];
  
let container =document.querySelector('.basket')
let f =0

while(f<products.length){
    f++
    container.insertAdjacentHTML('beforeend', `
         <div class="card">
            <img src="${products[f].image}"  alt="icon">      
             <div class="pi">
            <p class="name">${products[f].title}</p>
            <p class="price">${products[f].price}$</p>
          </div>
        </div>
        `)
}