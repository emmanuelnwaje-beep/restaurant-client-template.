// CUSTOMISE THESE DETAILS FOR EACH CLIENT.
const WHATSAPP_NUMBER = "2349060256867"; // International format, digits only. Replace this placeholder.
const CURRENCY = "$"; // Change to £, CAD $, ₦, etc.

const dishes = [
  {id:1,name:"House special bowl",category:"mains",description:"A hearty signature bowl with fresh herbs and house sauce.",price:14,image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&auto=format&fit=crop&q=85",tag:"CUSTOMER FAVOURITE"},
  {id:2,name:"Grilled goodness",category:"mains",description:"Freshly grilled, beautifully seasoned and full of flavour.",price:18,image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700&auto=format&fit=crop&q=85",tag:"MAINS"},
  {id:3,name:"Garden fresh salad",category:"sides",description:"Crisp greens, seasonal vegetables and a bright dressing.",price:9,image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&auto=format&fit=crop&q=85",tag:"FRESH PICK"},
  {id:4,name:"Golden fries",category:"sides",description:"Crispy, golden and perfect for sharing.",price:6,image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700&auto=format&fit=crop&q=85",tag:"SIDES"},
  {id:5,name:"Fresh fruit cooler",category:"drinks",description:"A refreshing blend made for sunny afternoons.",price:5,image:"https://images.unsplash.com/photo-1513558161293-cbddc0e8d7a5?w=700&auto=format&fit=crop&q=85",tag:"DRINKS"},
  {id:6,name:"Classic iced tea",category:"drinks",description:"A chilled classic with a little citrus twist.",price:4,image:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700&auto=format&fit=crop&q=85",tag:"DRINKS"}
];
let cart = [];
let activeFilter = "all";
const menuGrid = document.getElementById("menuGrid");

function money(amount){return CURRENCY + amount.toFixed(2)}
function renderMenu(){
  const visible = dishes.filter(d => activeFilter === "all" || d.category === activeFilter);
  menuGrid.innerHTML = visible.map(d => `
    <article class="menu-card">
      <div class="dish-art"><img src="${d.image}" alt="${d.name}" loading="lazy"></div>
      <div class="dish-info"><small>${d.tag}</small><h3>${d.name}</h3><p>${d.description}</p>
        <div class="dish-bottom"><span class="price">${money(d.price)}</span><button class="add-button" data-add="${d.id}" aria-label="Add ${d.name} to order">+</button></div>
      </div>
    </article>`).join("");
}
function updateCart(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  document.getElementById("cartCount").textContent = `${count} item${count===1?"":"s"}`;
  document.getElementById("cartTotal").textContent = count ? `Subtotal: ${money(total)}` : "Your basket is empty";
  document.getElementById("orderButton").disabled = count === 0;
}
menuGrid.addEventListener("click",event=>{
  const button = event.target.closest("[data-add]");
  if(!button)return;
  const dish = dishes.find(d=>d.id===Number(button.dataset.add));
  const existing = cart.find(item=>item.id===dish.id);
  if(existing)existing.qty++;else cart.push({...dish,qty:1});
  updateCart();
});
document.getElementById("filters").addEventListener("click",event=>{
  const button = event.target.closest("[data-filter]");
  if(!button)return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));
  renderMenu();
});
document.getElementById("orderButton").addEventListener("click",()=>{
  const lines = cart.map(item=>`${item.qty} x ${item.name} — ${money(item.price*item.qty)}`);
  const total = cart.reduce((sum,item)=>sum+item.price*item.qty,0);
  const message = `Hello! I'd like to place an order:\n${lines.join("\n")}\nSubtotal: ${money(total)}`;
  if(WHATSAPP_NUMBER === "10000000000"){alert("Please add the business WhatsApp number in js/script.js before using orders.");return;}
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank");
});
document.getElementById("menuToggle").addEventListener("click",()=>{
  const nav=document.getElementById("mainNav");
  const open=nav.classList.toggle("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contactWhatsapp").href = `https://wa.me/${WHATSAPP_NUMBER}`;
renderMenu();updateCart();
