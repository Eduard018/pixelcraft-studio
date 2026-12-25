const menu=document.querySelector(".menu"),nav=document.querySelector("#primary-navigation");
if(menu&&nav){
  menu.addEventListener("click",()=>{
    const isOpen=nav.classList.toggle("open");
    menu.setAttribute("aria-expanded",String(isOpen));
    menu.setAttribute("aria-label",isOpen?"Close menu":"Open menu");
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded","false");
    menu.setAttribute("aria-label","Open menu");
  }));
}
const year=document.querySelector("#year");
if(year) year.textContent=new Date().getFullYear();
const form=document.querySelector("form#contact-form");
if(form){
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const d=new FormData(form);
    const subject=encodeURIComponent("Website enquiry — "+(d.get("business")||d.get("name")));
    const body=encodeURIComponent("Name: "+d.get("name")+"\nBusiness: "+d.get("business")+"\nEmail: "+d.get("email")+"\n\n"+d.get("message"));
    location.href="mailto:Bussybe92@gmail.com?subject="+subject+"&body="+body;
  });
}