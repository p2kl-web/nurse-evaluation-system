export function togglePassword(toggleIcon,passwordInput) {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🤐'; 
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '🥸';
    }
}
export function errorinput(inputcon){
    const toggleIcon = document.createElement("span");
    toggleIcon.classList.add("toggle-error");
    inputcon.append(toggleIcon);

}



//password
[...document.querySelectorAll(".toggle-password")].forEach(btn =>{
    var passinput = btn.parentNode.querySelector("#password");
    btn.addEventListener('click',e=>{
        togglePassword(btn,passinput);
    });
});

//dropmenu
[...document.querySelectorAll(".dropmenu")].forEach(btn =>{
    const input = btn.parentNode.parentNode.querySelector("input");
    const dropinput = btn.parentNode.parentNode.querySelector(".inputbox div");
    const inputbox = btn.parentNode.parentNode.querySelector(".inputbox");
    const dropcontain = btn.parentNode.parentNode;

    btn.addEventListener('click',e=>{
        input.value=btn.innerHTML;
        dropinput.innerHTML=btn.innerHTML;
        dropinput.id="";
        dropcontain.id="";
        inputbox.id="notempty";
    });
});

//dropinput
[...document.querySelectorAll(".dropdown-container .inputbox")].forEach(btn =>{
    
    btn.addEventListener('click',e=>{
        [...document.querySelectorAll(".dropdown-container .inputbox")].forEach(btn1=>{
            if(btn1!=btn){
                btn1.parentNode.id="";
                if(btn1.querySelector("div").id!=""){
                    btn1.classList.remove("dropfocus");
                    btn1.querySelector("svg path").setAttribute("stroke","#c4c4c4");
                }
            }
            
        });
        if(btn.parentNode.id!="dropping"){
            btn.parentNode.id="dropping";
            btn.classList.add("dropfocus");
            btn.querySelector("svg path").setAttribute("stroke","#4c5df7");
        }else{
            btn.parentNode.id="";
            if(btn.querySelector("div").id!=""){
                btn.id="";
                btn.classList.remove("dropfocus");
                btn.querySelector("svg path").setAttribute("stroke","#c4c4c4");
            }
        }
        
    });
});


//srcbox: delegated so search boxes inside popups created later also work
document.addEventListener("input",e=>{
    const btn = e.target;
    if(!btn.matches || !btn.matches(".src-container .inputbox")) return;
    if(btn.value.length!=0){
        btn.parentNode.querySelector('.toggle-src').innerHTML="🤓";
        btn.id="not-empty";
    }else{
        btn.id="";
        btn.parentNode.querySelector('.toggle-src').innerHTML="🧐";
    }
    // filter the list on this page (or inside this popup) by text
    const value = btn.value.trim().toLowerCase();
    const scope = btn.closest(".popup") || document;
    scope.querySelectorAll(".Nurses > *, .wards > *, #child-box > *").forEach(item=>{
        item.style.display = !value || item.textContent.toLowerCase().includes(value) ? "" : "none";
    });
});

//radio
[...document.querySelectorAll(".form-choice")].forEach(choices=>{
    [...choices.querySelectorAll(".choice")].forEach(choice=>{
        const choice_input = choice.querySelector("input");
        choice_input.addEventListener("change",e=>{
            console.log(1);
            [...choices.querySelectorAll(".choice")].forEach(ch=>{
                const choice_input1 = ch.querySelector("input");
                if( choice_input.value!= choice_input1.value){
                    choice_input1.checked = 0;
                }
            });
        });
    });
});

