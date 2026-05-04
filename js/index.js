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


function addProduct(){
  
    if (validation(productName) && validation(productPrice) && validation(productCategory) && validation(productDescription)) {
       var product = {
        name : productName.value.trim(),
        price : productPrice.value ,
        category : productCategory.value.trim(),
        description : productDescription.value.trim(),
        image : productImage.files[0] ? `images/${productImage.files[0]?.name}` : "images/electronics.jpg"
    }
    productsList.push(product)
    localStorage.setItem("productData" , JSON.stringify(productsList))
    clear()
    displayProduct()
    scrolldown()
      
    
    Swal.fire({
  icon: "success",
  title: "Added",
  text: "Your product is add to your list successfully 👍❤️!",
  confirmButtonText: 'Ok'
});
    
}
   else{
     Swal.fire({
  icon: "error",
  title: "error",
  text: "Sorry , you input invalid data 😒!",
  confirmButtonText: 'Ok'
});
   }
  }

function clear(){
    productName.value = null
    productPrice.value = null
    productDescription.value = null
    productCategory.value = null
    productImage.value = null

     productName.classList.remove("is-valid" , "is-invalid")
    productPrice.classList.remove("is-valid" , "is-invalid")
    productDescription.classList.remove("is-valid" , "is-invalid")
    productCategory.classList.remove("is-valid" , "is-invalid")
    productImage.classList.remove("is-valid" , "is-invalid")
}

function getbox(i){
  return `<div class="col-md-3">
            <div class="card overflow-hidden shadow">
              <div class="photo overflow-hidden">
                <img  src="${productsList[i].image}" class="card-img-top object-fit-cover h-100 " alt="${productsList[i].name}" />
              </div>
              <div class="card-body text-center text-capitalize">
                <div class="d-flex justify-content-center align-items-center">
                  <h5 class="card-title  text-center py-1 px-2  rounded-3 bg-info ">${productsList[i].name.split(" ").slice(0,1).join(" ")}</h5>
                </div>
                <apan class="fw-bold text-danger">${productsList[i].price}</apan>
                <p>${productsList[i].category.split(" ").slice(0,1).join(" ")}</p>
                <p>${productsList[i].description.split(" ").slice(0,4).join(" ")}</p>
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
        name : productName.value.trim(),
        price : productPrice.value ,
        category : productCategory.value.trim(),
        description : productDescription.value.trim(),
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



function validation(elemnt){

  var text = elemnt.value
  var regex = {
    productName : /^[A-Z][a-z]{2,10} {1}[A-Z][a-z]{2,10}$/ ,
    productPrice : /^\d{1,10}(\.\d{1,2})?$/,
    productCategory : /^(tv|mobile|electronics|screens)$/,
    productDescription : /^[\w\W\s]{3,150}$/

  }
  if (regex[elemnt.id].test(text)) {
    elemnt.classList.add("is-valid")
    elemnt.classList.remove("is-invalid")
    elemnt.nextElementSibling.classList.add("d-none")
    return true;
  }
  else{
    elemnt.classList.remove("is-valid")
    elemnt.classList.add("is-invalid")
    elemnt.nextElementSibling.classList.remove("d-none")
    return false ;
  }
}

















