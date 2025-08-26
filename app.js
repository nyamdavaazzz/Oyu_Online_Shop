// ======= Admin Login =======
const adminUserName = "admin";
const adminPassword = "1234";

function loginAdmin(){
  const user=document.getElementById("adminUser").value;
  const pass=document.getElementById("adminPass").value;
  const msg=document.getElementById("loginMsg");
  if(user===adminUserName && pass===adminPassword){
    document.getElementById("loginDiv").style.display="none";
    document.getElementById("adminDiv").style.display="block";
    renderAdminProducts();
  }else{
    msg.textContent="❌ Нэвтрэх нэр эсвэл нууц үг буруу!";
  }
}

// ======= LocalStorage Helpers =======
function getProducts(){ return JSON.parse(localStorage.getItem("products")||'[]') }
function saveProducts(p){ localStorage.setItem("products",JSON.stringify(p)) }

// ======= Admin: Add Product =======
const addForm=document.getElementById("addProductForm");
if(addForm){
  addForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name=document.getElementById("productName").value;
    const price=document.getElementById("productPrice").value;
    const files=document.getElementById("productImages").files;
    let images=[], loaded=0;
    for(let i=0;i<files.length;i++){
      const reader=new FileReader();
      reader.onload=function(event){
        images.push(event.target.result);
        loaded++;
        if(loaded===files.length){
          const products=getProducts();
          products.push({name,price:Number(price),images});
          saveProducts(products);
          addForm.reset();
        }
      }
      reader.readAsDataURL(files[i]);
    }
  });
}

// ======= Render Products =======
const productList=document.getElementById("product-list");
const adminList=document.getElementById("admin-product-list");
const cartEl=document.getElementById("cart");
const cartTotal=document.getElementById("cart-total");
let cart=[];

function renderProducts(){
  if(!productList) return;
  productList.innerHTML="";
  const products=getProducts();
  products.forEach((p,index)=>{
    const div=document.createElement("div");
    div.className="product";
    let imgHtml=`<img src="${p.images[0]}" id="main-img-${index}">`;
    let thumbs=p.images.map(img=>`<img src="${img}" onclick="changeImage(${index},'${img}')">`).join("");
    div.innerHTML=`
      ${imgHtml}
      <div class="thumbnails">${thumbs}</div>
      <h3>${p.name}</h3>
      <p>Үнэ: ${p.price}₮</p>
      <button onclick="addToCart(${index})">Сагсанд нэмэх</button>
      <button onclick="buyProduct(${index})">Худалдан авах</button>
    `;
    productList.appendChild(div);
  });
}

// ======= Change Thumbnail =======
function changeImage(index,imgSrc){
  document.getElementById(`main-img-${index}`).src=imgSrc;
}

// ======= Cart =======
function addToCart(i){
  const products=getProducts();
  cart.push(products[i]);
  renderCart();
}

function removeFromCart(index){
  cart.splice(index,1);
  renderCart();
}

function renderCart(){
  cartEl.innerHTML="";
  let total=0;
  cart.forEach((c,i)=>{
    const li=document.createElement("li");
    li.innerHTML=`${c.name} - ${c.price}₮ <button onclick="removeFromCart(${i})">❌</button>`;
    cartEl.appendChild(li);
    total+=c.price;
  });
  cartTotal.textContent=`Нийт дүн: ${total}₮`;
}

// ======= Buy Product (50% advance) =======
function buyProduct(i){
  const products=getProducts();
  const p=products[i];
  alert(`Та "${p.name}" барааг худалдан авахад\n50% урьдчилгаа: ${p.price/2}₮\nЗахиалгаар 7-14 хоногт ирнэ, үлдсэн мөнгө бараа авсны дараа төлнө.`);
}


// ======= Admin render with edit/delete =======
function renderAdminProducts(){
  if(!adminList) return;
  adminList.innerHTML="";
  const products=getProducts();
  products.forEach((p,index)=>{
    const div=document.createElement("div");
    div.className="product";
    let imgHtml=`<img src="${p.images[0]}">`;
    div.innerHTML=`
      ${imgHtml}
      <h3>${p.name}</h3>
      <p>Үнэ: ${p.price}₮</p>
      <button onclick="deleteProduct(${index})">Устгах</button>
    `;
    adminList.appendChild(div);
  });
}

function deleteProduct(i){
  const products=getProducts();
  products.splice(i,1);
  saveProducts(products);
  renderProducts();
  renderAdminProducts();
}

// ======= Auto-refresh products for live updates =======
let lastCount=getProducts().length;
setInterval(()=>{
  const products=getProducts();
  if(products.length !== lastCount){
    renderProducts();
    lastCount=products.length;
  }
  renderAdminProducts();
},500);

// Initial render
renderProducts();
renderCart();
renderAdminProducts();
document.getElementById("purchaseBtn").addEventListener("click", function() {
  let total = parseFloat(document.getElementById("total").innerText);
  let deposit = total * 0.5;
  document.getElementById("deposit").innerText = deposit.toLocaleString();
  document.getElementById("orderInfo").style.display = "block";
});

