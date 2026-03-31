function showMenu(){
    document.getElementById("menu").style.display = "block";
    window.scrollTo({top: document.getElementById("menu").offsetTop, behavior: "smooth"});
  }
  
  function showOrder(){
    document.getElementById("order").style.display = "block";
    window.scrollTo({top: document.getElementById("order").offsetTop, behavior: "smooth"});
  
    const sections = document.querySelectorAll(".section");
    const orderList = document.getElementById("orderList");
    orderList.innerHTML = "";
  
    sections.forEach(section => {
      const title = section.querySelector("h3").textContent;
      const items = section.querySelectorAll(".item");
  
      let card = document.createElement("div");
      card.className = "order-card";
      card.innerHTML = `<h4>${title}</h4>`;
  
      items.forEach(item => {
        const name = item.querySelector(".name").textContent.trim();
        const price = item.querySelector(".price").textContent.trim();
  
        const row = document.createElement("div");
        row.className = "order-item";
        row.innerHTML = `
          <label>
            <input type="checkbox" data-price="${price}" value="${name}">
            ${name} - ${price} د.ع
          </label>
          <input type="number" min="1" value="1">
        `;
        card.appendChild(row);
      });
  
      orderList.appendChild(card);
    });
  
    orderList.addEventListener("change", updateTotal);
  }
  
  function updateTotal(){
    let total = 0;
    document.querySelectorAll("#orderList .order-item").forEach(item => {
      let checkbox = item.querySelector("input[type=checkbox]");
      let qty = item.querySelector("input[type=number]").value;
      if(checkbox.checked){
        total += parseInt(checkbox.dataset.price) * parseInt(qty);
      }
    });
    document.getElementById("total").textContent = total;
  }
  
  function sendOrder(){
    let table = document.getElementById("table").value;
    let note = document.getElementById("note").value;
    let message = `طلب جديد:%0Aرقم الطاولة: ${table}%0Aالطلبات:%0A`;
  
    document.querySelectorAll("#orderList .order-item").forEach(item => {
      let checkbox = item.querySelector("input[type=checkbox]");
      let qty = item.querySelector("input[type=number]").value;
      if(checkbox.checked){
        message += `- ${checkbox.value} × ${qty}%0A`;
      }
    });
  
    message += `المجموع الكلي: ${document.getElementById("total").textContent} د.ع%0A`;
    if(note) message += `ملاحظة: ${note}%0A`;
  
    window.open(`https://wa.me/9647702017910?text=${message}`);
  }