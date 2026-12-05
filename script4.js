let menuBtn=document.getElementById("menu-btn");
let menu=document.getElementById("menu");
menuBtn.onclick=function(){
    menu.classList.toggle("active");
};
let themeBtn=document.getElementById("theme-btn");
themeBtn.onclick=function(){
    document.body.classList.toggle("light-mode");
    if(document.body.classList.contains("light-mode")){
        themeBtn.innerHTML="🌙";
    }
    else{
        themeBtn.innerHTML="☀️";
    }
}
let sections=document.querySelectorAll("main section");
let observer=new 
IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
        
    });
});
sections.forEach(function (section) {
    section.classList.add("hidden");
    observer.observe(section);
});
// let contactForm=document.getElementById("contact-form");
// let formResult=document.getElementById("form-result");
// contactForm.onsubmit=async function(event){
//     event.preventDefault();
//     formResult.innerHTML="در حال ارسال پیام..."
//     let formData={
//         name:document.getElementById("name").value.trim(),
//         email:document.getElementById("email").value.trim(),
//         message:document.getElementById("message").value.trim()
//     }
// };
// try
const contactForm=document.getElementById("contact-form");
const formResult=document.getElementById("form-result");
contactForm.addEventListener("submit"),async function(event){
    event.preventDefault();
    formResult.textContent="در حال ارسال پیام..";
    const formData={
        name:
        document.getElementById("name").value,
        email:
        document.getElementById("email").value,
        message:
        document.getElementById("message").value,
        _subject:"پیام جدید از"+document.getElementById("name").value,
        _replyto:
        document.getElementById("email").value
    };
    try{
        const response=await fetch(contactForm.action , {
            method:"POST",
            headers:{
                "content-Type":"application/json",
                "Accept":"application/json"
            },
            body:JSON.stringify(formData)
        }
            );
        const data=await response.json();
        if(String(data.success)==="true"){
            formResult.textContent="پیام شما با موفقیت ارسال شد";
            contactForm.reset();
        }
        else{
            formResult.textContent="ارسال پیام ناموفق بود";}
        }
        catch(error){
            formResult.textContent="خطا در ارسال پیام";
        }
};
