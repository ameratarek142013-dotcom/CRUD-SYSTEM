var productName = document.getElementById("productName")
var productPrice = document.getElementById("productPrice")
var productCategory = document.getElementById("productCategory")
var productDescription = document.getElementById("productDescription")
var productImage = document.getElementById("productImage")
var searchInput = document.getElementById("search")
var buttonAdd = document.getElementById("btnAdd")
var buttonUpdate = document.getElementById('btnUpdate')
var currentIndex = 0


var productsList = []

if (localStorage.getItem("productData") !== null) {
    productsList = JSON.parse(localStorage.getItem("productData"))
    displayProduct()
}

scrollTop()
function addProduct (){
    var product = {
        name : productName.value,
        price : productPrice.value ,
        category : productCategory.value,
        description : productDescription.value,
        image : productImage.files[0] ? `images/${productImage.files[0]?.name}` : "images/electronics.jpg"
    }
    productsList.push(product)
    localStorage.setItem("productData" , JSON.stringify(productsList))
    clear()
    displayProduct()
    console.log(productsList);
    scrolldown()
    
}

function clear(){
    productName.value = null
    productPrice.value = null
    productDescription.value = null
    productCategory.value = null
    productImage.value = null
}

function getbox(i){
  return `<div class="col-md-3">
            <div class="card overflow-hidden shadow">
              <div class="photo overflow-hidden">
                <img  src="${productsList[i].image}" class="card-img-top object-fit-cover h-100 " alt="${productsList[i].name}" />
              </div>
              <div class="card-body text-center text-capitalize">
                <div class="d-flex justify-content-center align-items-center">
                  <h5 class="card-title  text-center py-1 px-2  rounded-3 bg-info ">${productsList[i].name}</h5>
                </div>
                <apan class="fw-bold text-danger">${productsList[i].price}</apan>
                <p>${productsList[i].category}</p>
                <p>${productsList[i].description}</p>
              </div>
              <div class="card-footer text-center p-3">
                <button onclick="deleteProduct(${i})" class="btn btn-outline-danger btn-sm mb-2 mb-lg-0">Delete <i class="fa-solid fa-trash"></i></button>
                <button onclick="editeProduct(${i})" class="btn btn-outline-warning btn-sm">Update <i class="fa-solid fa-edit"></i></button>
              </div>
            </div>
          </div>`
}

function displayProduct(){

    box = ""
   for(var i=0 ;  i< productsList.length ;  i++){
    box+= getbox(i)
   }
   document.getElementById("rowData").innerHTML = box ;
}


function deleteProduct(index){
  productsList.splice(index,1)
  localStorage.setItem("productData",JSON.stringify(productsList))
  displayProduct()
}



function search(){
 var serchInput = searchInput.value

    box = ""
   for(var i=0 ;  i< productsList.length ;  i++){
    if (productsList[i].name.toLowerCase().includes(serchInput.toLowerCase())) {
      
    
    box+= getbox(i)
     } }
   document.getElementById("rowData").innerHTML = box ;
  
}



function editeProduct(index){
  currentIndex = index
  productName.value = productsList[index].name
    productPrice.value = productsList[index].price
    productDescription.value = productsList[index].description
    productCategory.value = productsList[index].category

buttonAdd.classList.add("d-none")
buttonUpdate.classList.remove("d-none")

    scrollTop()
}




function updateProduct(){

 var product = {
        name : productName.value,
        price : productPrice.value ,
        category : productCategory.value,
        description : productDescription.value,
        image : productImage.files[0] ? `images/${productImage.files[0]?.name}` : "images/electronics.jpg"
    }
    productsList.splice(currentIndex,1,product)
    localStorage.setItem("productData",JSON.stringify(productsList))
    displayProduct()
    clear()
     
    buttonAdd.classList.remove("d-none")
    buttonUpdate.classList.add("d-none")
    scrolldown()
}



function scrollTop(){
  window.scrollTo({
    top : 0, behavior : "smooth" }
  )
}
function scrolldown(){
  window.scrollTo({
    top : document.body.scrollHeight , behavior : "smooth" }
  )
}