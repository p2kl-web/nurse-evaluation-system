import { togglePassword } from "../../js/component.js"
const scroll_pos = {top:0,left:0};
let graph = [];

async function createTree() {
    const tree = {tree:[],wards:""};
    document.querySelector(".loading-container").style.display = "flex";

    const res = await fetch("/admin/getward_N",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include'
        });
    const data =  await res.json();
    document.querySelector(".loading-container").style.display = "";

    console.log(data);
    tree.wards = data.wards;
    const nurses = data.nurse;
    const users = data.users;
    const observers = data.observers;
    tree.Jpos = data.Jpos;

    observers.forEach(obser=>{
        obser.child = [];
        obser.personnel.forEach(id=>{
            users.forEach(user=>{
                if(user._id==id){
                    user.child = [];
                    nurses.forEach(nurse=>{
                        if(nurse.personnel == user._id){
                            nurse.child=[];
                            user.child.push(nurse);
                        }
                    });
                    obser.child.push(user);
                }
            });
        });
        tree.tree.push(obser);
        
    });
    tree.users=users;
    return tree;


}
document.querySelector("body").addEventListener("mousedown",e=>{
    if(e.target.classList[0] == "nur-box"){
        return 0;
    }
    document.querySelector(".the-body").style.cursor ="grabbing";

    let mouse_start= {top:e.clientY,left:e.clientX};
    
    document.querySelector("body").addEventListener("mousemove",move);
    document.querySelector("body").addEventListener("mouseup",unmove);
    function move(e){

        scrollTo(scroll_pos.left - (e.clientX-mouse_start.left),scroll_pos.top-(e.clientY-mouse_start.top));
        scroll_pos.top = scroll_pos.top-(e.clientY-mouse_start.top); 
        scroll_pos.left = scroll_pos.left - (e.clientX-mouse_start.left);

        if(scroll_pos.top<0){
            scroll_pos.top=0;
        }
        if(scroll_pos.left<0){
            scroll_pos.left=0;
        }
        mouse_start.left=e.clientX;
        mouse_start.top=e.clientY;
        

    }
    function unmove(e){
        document.querySelector(".the-body").style.cursor ="";
        document.querySelector("body").removeEventListener("mousemove",move);
        document.querySelector("body").removeEventListener("mouseup",unmove);
    }
});

const re= async ()=>{
    graph= await createTree();
    scroll_pos.left=window.scrollX;
    scroll_pos.top=window.scrollY;
    document.querySelector(".tree").remove();
    document.querySelector(".the-body").innerHTML = `<div class="tree">
            <ul>
                <div class="nur-box" id="Admin" style="width: 8rem;height: 8rem;font-size: 1rem;margin: 16px auto;">
                    <div class="toggle">
                        <svg fill="#5742f0" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 474.565 474.565" xml:space="preserve" stroke="#5742f0"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M255.204,102.3c-0.606-11.321-12.176-9.395-23.465-9.395C240.078,95.126,247.967,98.216,255.204,102.3z"></path> <path d="M134.524,73.928c-43.825,0-63.997,55.471-28.963,83.37c11.943-31.89,35.718-54.788,66.886-63.826 C163.921,81.685,150.146,73.928,134.524,73.928z"></path> <path d="M43.987,148.617c1.786,5.731,4.1,11.229,6.849,16.438L36.44,179.459c-3.866,3.866-3.866,10.141,0,14.015l25.375,25.383 c1.848,1.848,4.38,2.888,7.019,2.888c2.61,0,5.125-1.04,7.005-2.888l14.38-14.404c2.158,1.142,4.55,1.842,6.785,2.827 c0-0.164-0.016-0.334-0.016-0.498c0-11.771,1.352-22.875,3.759-33.302c-17.362-11.174-28.947-30.57-28.947-52.715 c0-34.592,28.139-62.739,62.723-62.739c23.418,0,43.637,13.037,54.43,32.084c11.523-1.429,22.347-1.429,35.376,1.033 c-1.676-5.07-3.648-10.032-6.118-14.683l14.396-14.411c1.878-1.856,2.918-4.38,2.918-7.004c0-2.625-1.04-5.148-2.918-7.004 l-25.361-25.367c-1.94-1.941-4.472-2.904-7.003-2.904c-2.532,0-5.063,0.963-6.989,2.904l-14.442,14.411 c-5.217-2.764-10.699-5.078-16.444-6.825V9.9c0-5.466-4.411-9.9-9.893-9.9h-35.888c-5.451,0-9.909,4.434-9.909,9.9v20.359 c-5.73,1.747-11.213,4.061-16.446,6.825L75.839,22.689c-1.942-1.941-4.473-2.904-7.005-2.904c-2.531,0-5.077,0.963-7.003,2.896 L36.44,48.048c-1.848,1.864-2.888,4.379-2.888,7.012c0,2.632,1.04,5.148,2.888,7.004l14.396,14.403 c-2.75,5.218-5.063,10.708-6.817,16.438H23.675c-5.482,0-9.909,4.441-9.909,9.915v35.889c0,5.458,4.427,9.908,9.909,9.908H43.987z"></path> <path d="M354.871,340.654c15.872-8.705,26.773-25.367,26.773-44.703c0-28.217-22.967-51.168-51.184-51.168 c-9.923,0-19.118,2.966-26.975,7.873c-4.705,18.728-12.113,36.642-21.803,52.202C309.152,310.022,334.357,322.531,354.871,340.654z "></path> <path d="M460.782,276.588c0-5.909-4.799-10.693-10.685-10.693H428.14c-1.896-6.189-4.411-12.121-7.393-17.75l15.544-15.544 c2.02-2.004,3.137-4.721,3.137-7.555c0-2.835-1.118-5.553-3.137-7.563l-27.363-27.371c-2.08-2.09-4.829-3.138-7.561-3.138 c-2.734,0-5.467,1.048-7.547,3.138l-15.576,15.552c-5.623-2.982-11.539-5.481-17.751-7.369v-21.958 c0-5.901-4.768-10.685-10.669-10.685H311.11c-2.594,0-4.877,1.04-6.739,2.578c3.26,11.895,5.046,24.793,5.046,38.552 c0,8.735-0.682,17.604-1.956,26.423c7.205-2.656,14.876-4.324,22.999-4.324c36.99,0,67.086,30.089,67.086,67.07 c0,23.637-12.345,44.353-30.872,56.303c13.48,14.784,24.195,32.324,31.168,51.976c1.148,0.396,2.344,0.684,3.54,0.684 c2.733,0,5.467-1.04,7.563-3.13l27.379-27.371c2.004-2.004,3.106-4.721,3.106-7.555s-1.102-5.551-3.106-7.563l-15.576-15.552 c2.982-5.621,5.497-11.555,7.393-17.75h21.957c2.826,0,5.575-1.118,7.563-3.138c2.004-1.996,3.138-4.72,3.138-7.555 L460.782,276.588z"></path> <path d="M376.038,413.906c-16.602-48.848-60.471-82.445-111.113-87.018c-16.958,17.958-37.954,29.351-61.731,29.351 c-23.759,0-44.771-11.392-61.713-29.351c-50.672,4.573-94.543,38.17-111.145,87.026l-9.177,27.013 c-2.625,7.773-1.368,16.338,3.416,23.007c4.783,6.671,12.486,10.631,20.685,10.631h315.853c8.215,0,15.918-3.96,20.702-10.631 c4.767-6.669,6.041-15.234,3.4-23.007L376.038,413.906z"></path> <path d="M120.842,206.782c0,60.589,36.883,125.603,82.352,125.603c45.487,0,82.368-65.014,82.368-125.603 C285.563,81.188,120.842,80.939,120.842,206.782z"></path> </g> </g></svg>
                    </div>
                    <div id="nur-name" style="text-align: center;">Admin</div>
                </div>
                
                <ul id="obser">
                    
                </ul>
                
                
            </ul>
           
        </div>`;
    creategraph();
    window.scrollTo(scroll_pos.left,scroll_pos.top);


    
}

const adminclick=e=>{
   const inner =  `
        <h1 id="box-name" style="align-items: center;font-size: 2rem;">
            Admin
        </h1>
        <h2 class="header" style="display: flex;align-items: center;">
            Child
            <button id="add" class="button0" style="background-color: #fff;border: 1px solid#2131eb;color: #2131eb;margin-left:1rem;height: 1.3rem;padding: 1px 10px ;font-size: 0.7rem;font-weight: 500;">Add</button>
        </h2>
        <div id="child-box" style="width: 100%;display: flex;flex-direction: column;gap: 1rem;height: 70%;overflow: auto;padding: 1rem;">
            
        </div>
        <h2 class="header" style="display: flex;align-items: center;">
            Admin username&password
        </h2>
         <div class="outter" style="margin-top: 1rem;">
            <div class="design-box2">
                <div class="head">Name</div>
                <div class="value">
                    <input  class="inputbox" id="name" placeholder="Username or Email">
                    <div class="toggle-error"></div>
                    <span class="toggle-error2">!</span>
                </div>
            </div>
        </div>
        <div class="outter" style="margin-top: 1rem;">
            <div class="design-box2">
                <div class="head">password</div>
                <div class="value">
                    <div class="password-container">
                        <input type="password" class="inputbox" placeholder="New Password" id="password">
                        <span class="toggle-password">🥸</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="outter" style="margin: 1rem 0;margin-buttom: 2rem;">
            <div class="design-box2">
                <div class="head">New password</div>
                <div class="value">
                    <div class="password-container">
                        <input type="password" class="inputbox" placeholder="New Password" id="password">
                        <span class="toggle-password">🥸</span>
                    </div>
                </div>
            </div>
        </div>
        <button class="button2" style="background-color: #fff;border: 1px solid#2131eb;color: #2131eb;">Save</button>

        <div class="close">
            X
        </div>
    `;
    
    
    [...document.querySelectorAll(".editing-box")].forEach(ele=>{
        ele.remove();
    });
    [...document.querySelectorAll(".flex-nur")].forEach(e=> e.style.border = "" );

    const edit_box = document.createElement("div");
    
    edit_box.classList.add("editing-box");
    edit_box.innerHTML = inner;
    [...edit_box.querySelectorAll(".toggle-password")].forEach(btn =>{
        var passinput = btn.parentNode.querySelector("#password");
        btn.addEventListener('click',e=>{
            togglePassword(btn,passinput);
        });
    });
    document.querySelector("body").append(edit_box);
    const child_box = edit_box.querySelector("#child-box");
    graph.tree.forEach(element=>{
        const box = document.createElement("div");
        box.classList.add("design-box0");
        
        box.innerHTML = `
                    <div style="width: max-content;">
                        <svg fill="#5156ec" class="toggle"  version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000" stroke-width="1.024"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M179.206,366.646c-0.049-0.014-0.098-0.027-0.147-0.04l-29.81-7.742c-2.527-0.744-4.523-2.052-4.954-2.736l-0.02-16.215 c0.025-0.03,0.051-0.057,0.076-0.086c10.221-12.216,15.85-28.045,15.85-44.57v-12.076c10.197-33.219,3.011-62.02-0.677-70.403 c-0.013-0.029-0.029-0.054-0.042-0.083c-0.07-0.154-0.147-0.303-0.226-0.451c-0.048-0.09-0.094-0.182-0.145-0.27 c-0.075-0.128-0.156-0.251-0.238-0.375c-0.068-0.103-0.133-0.206-0.205-0.305c-0.068-0.094-0.142-0.182-0.214-0.272 c-0.094-0.119-0.188-0.238-0.288-0.35c-0.057-0.064-0.118-0.123-0.177-0.185c-0.122-0.128-0.244-0.255-0.373-0.374 c-0.05-0.046-0.104-0.088-0.155-0.132c-0.143-0.125-0.286-0.248-0.437-0.361c-0.056-0.042-0.115-0.08-0.172-0.12 c-0.15-0.107-0.3-0.213-0.456-0.309c-0.076-0.047-0.155-0.087-0.232-0.131c-0.142-0.081-0.283-0.163-0.43-0.235 c-0.102-0.05-0.207-0.093-0.311-0.139c-0.128-0.056-0.254-0.115-0.385-0.165c-0.12-0.045-0.243-0.083-0.365-0.122 c-0.122-0.04-0.242-0.082-0.365-0.116c-0.123-0.034-0.248-0.058-0.373-0.086c-0.129-0.029-0.258-0.06-0.389-0.083 c-0.112-0.019-0.226-0.031-0.34-0.045c-0.149-0.019-0.298-0.039-0.449-0.05c-0.096-0.007-0.193-0.007-0.29-0.01 c-0.171-0.006-0.343-0.01-0.515-0.005c-0.085,0.003-0.17,0.011-0.255,0.016c-0.183,0.011-0.366,0.026-0.549,0.05 c-0.027,0.004-0.054,0.004-0.081,0.008c-7.708,1.103-17.114-1.15-27.07-3.534c-17.61-4.217-37.474-8.961-54.875,3.584 c-16.826,1.446-28.757,15.586-28.757,34.698c0,13.898,6.449,38.721,7.927,44.229v6.681c0,17.249,5.969,33.193,15.538,45.087 l-0.022,17.32c-0.43,0.684-2.427,1.992-4.954,2.736l-29.809,7.742c-0.049,0.013-0.098,0.026-0.147,0.04 C9.928,371.98,0,390.581,0,406.208v8.64C0,424.306,8.277,432,18.452,432l85.418-0.009c0.062,0.001,0.121,0.009,0.183,0.009 c0.062,0,0.122-0.008,0.184-0.009l85.419-0.009c10.174,0,18.451-7.694,18.451-17.151v-8.64 C208.107,390.563,198.18,371.961,179.206,366.646z M104.087,382.691l-27.743-16.646c2.115-2.677,3.467-5.927,3.467-9.781 l0.004-3.437c7.4,4.362,15.669,6.84,24.326,6.84c8.498,0,16.699-2.2,24.15-6.364l0.004,2.933c0,3.967,1.43,7.293,3.65,10.013 L104.087,382.691z M64.296,291.007c0-7.951,3.365-19.58,5.88-26.936c36.247,0.832,63.597,9.537,74.026,13.397v4.44 c0,0.024,0,0.049,0,0.073v13.275c0,14.104-5.305,27.026-13.579,35.967c-0.019,0.019-0.036,0.038-0.054,0.057 c-7.113,7.66-16.409,12.386-26.427,12.386c-21.227,0-39.846-23.331-39.846-49.928V291.007z M71.992,224 c0.056,0,0.11-0.007,0.166-0.008c0.205-0.004,0.411-0.011,0.616-0.031c0.101-0.01,0.199-0.028,0.299-0.042 c0.16-0.022,0.319-0.042,0.477-0.073c0.117-0.023,0.23-0.055,0.345-0.083c0.138-0.034,0.277-0.065,0.414-0.106 c0.123-0.037,0.241-0.083,0.361-0.125c0.125-0.044,0.251-0.086,0.374-0.137c0.127-0.053,0.25-0.114,0.373-0.173 c0.112-0.053,0.224-0.102,0.334-0.161c0.137-0.073,0.268-0.156,0.399-0.236c0.091-0.056,0.185-0.107,0.274-0.167 c0.161-0.108,0.315-0.226,0.468-0.344c0.053-0.041,0.108-0.075,0.16-0.118c11.771-9.618,27.047-5.96,43.22-2.088 c8.706,2.084,17.645,4.219,26.325,4.251c2.086,7.707,4.137,21.364,1.934,37.632C135.513,257.247,104.961,248,64.607,248 c-0.021,0-0.041,0.003-0.062,0.003c-0.178,0.001-0.355,0.013-0.532,0.027c-0.094,0.007-0.188,0.01-0.281,0.02 c-0.143,0.016-0.284,0.041-0.425,0.065c-0.125,0.021-0.25,0.037-0.373,0.063c-0.093,0.02-0.183,0.047-0.275,0.071 c-0.165,0.041-0.331,0.081-0.492,0.133c-0.044,0.014-0.087,0.033-0.13,0.048c-0.202,0.069-0.402,0.141-0.596,0.224 c-0.021,0.009-0.04,0.02-0.061,0.029c-0.213,0.094-0.422,0.194-0.625,0.306c-0.053,0.029-0.103,0.064-0.156,0.095 c-0.166,0.096-0.331,0.193-0.489,0.3c-0.125,0.085-0.244,0.18-0.364,0.272c-0.079,0.061-0.163,0.117-0.24,0.181 c-0.156,0.128-0.303,0.268-0.449,0.408c-0.037,0.036-0.078,0.069-0.115,0.105c-0.137,0.137-0.264,0.283-0.391,0.431 c-0.042,0.049-0.088,0.094-0.129,0.144c-0.1,0.122-0.191,0.252-0.284,0.38c-0.062,0.086-0.128,0.169-0.187,0.257 c-0.065,0.098-0.123,0.202-0.184,0.303c-0.078,0.129-0.158,0.257-0.229,0.391c-0.041,0.078-0.076,0.159-0.115,0.239 c-0.053,0.108-0.108,0.213-0.156,0.323c-0.553-3.772-0.9-7.24-0.9-9.99C56.369,234.143,60.46,224,71.992,224z M18.451,416 c-1.634,0-2.451-0.932-2.451-1.151v-8.64c0-9.578,5.891-20.925,17.15-24.118l27.105-7.04l35.798,21.479v19.462L18.451,416z M192.107,414.83c0,0.22-0.817,1.151-2.452,1.151l-77.602,0.008v-19.422l36.279-21.412l26.626,6.915 c11.259,3.193,17.149,14.54,17.149,24.118V414.83z"></path> <path d="M488,80H120c-13.234,0-24,10.766-24,24v72.002c0,4.418,3.582,8,8,8s8-3.582,8-8V104c0-4.411,3.589-8,8-8h368 c4.411,0,8,3.589,8,8v256c0,4.411-3.589,8-8,8H224.001c-4.418,0-8,3.582-8,8s3.582,8,8,8H488c13.234,0,24-10.766,24-24V104 C512,90.766,501.234,80,488,80z"></path> <path d="M280,272c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8v56h-32c-4.418,0-8,3.582-8,8s3.582,8,8,8h272c4.418,0,8-3.582,8-8 s-3.582-8-8-8h-16V192c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8v136h-16V144c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8 v184h-16V272z M264,280v16h-32v-16H264z M424,200v48h-32v-48H424z M392,264h32v64h-32V264z M344,152v32h-32v-32H344z M312,200h32 v128h-32V200z M232,328v-16h32v16H232z"></path> </g> </g></svg>
                    </div>
                    <div>
                        <h2 class="head" style="text-align: start;">${element.Name}</h2>
                        <div style="width: max-content;">Id : ${element.Id}</div>
                    </div>
               `;
        box.addEventListener("click",e=>{
           [...document.querySelector(".tree").querySelectorAll(".nur-box")].forEach(em=>{
                if(em.getAttribute("Oid")==element._id){
                    em.click();
                }
           });
        });
        child_box.append(box);
    });


    //เปิดปิด
    document.querySelector(".close").addEventListener("click",e=>{
        edit_box.remove();
        document.querySelector("#Admin").style.border = "";
        document.querySelector("#Admin").style.filter = "";
    });
    [...document.querySelectorAll(".nur-box")].forEach(ele=>{
        ele.style.border = "";
        ele.style.filter = "";

    });
    document.querySelector("#Admin").scrollIntoView({block:"center",behavior:"smooth"});
    scroll_pos.left=window.scrollX;scroll_pos.top=window.scrollY;
    document.querySelector("#Admin").style.border = "2px solid black";
    document.querySelector("#Admin").style.filter = "brightness(80%)";

    //Add
    edit_box.querySelector("#add").addEventListener("click",e=>{
        document.querySelector("body").style.overflow="hidden";
        const inner = `
        <div class="popupback">
            <div class="content">
                <h1 id="box-name" style="align-items: center;font-size: 2rem;margin-bottom: 1rem;">
                    Add Branch-Head
                </h1>
                <div class="outter" style="margin-top: 1rem;">
                    <div class="design-box2" >
                        <div class="head">Name</div>
                        <div class="value" style="padding:0;">
                            <input  class="inputbox" id="name" placeholder="Name">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <div class="outter" style="margin-top: 1rem;">
                    <div class="design-box2" >
                        <div class="head">Password</div>
                        <div class="value" style="padding:0;">
                            <input  class="inputbox" id="Password" placeholder="Password">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <div class="outter" style="margin: 1rem 0;">
                    <div class="design-box2" >
                        <div class="head">Id</div>
                        <div class="value" style="padding:0;">
                            <input  class="inputbox" id="Id" placeholder="Id">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <button class="button1">Create Branch-Head</button>
            </div>
        </div>`;
        const popup = document.createElement("div");
        popup.classList.add("popup");
        popup.innerHTML = inner;
        document.querySelector("body").append(popup);
        //เพิ่ม
        popup.querySelector(".button1").addEventListener("click",async e=>{
            document.querySelector(".loading-container").style.display = "flex";
            const res = await fetch("/admin/createob",{method:'POST'
                ,headers:{'Content-Type': 'application/json'}
                ,credentials: 'include'
                ,body:JSON.stringify({Name:popup.querySelector("#name").value,
                    password:md5(popup.querySelector("#Password").value),
                    Id:popup.querySelector("#Id").value,
                })
                }
            );
            const data = await res.text();
            console.log(data);
            await re();
            document.querySelector(".loading-container").style.display = "";
        });
        
        popup.addEventListener("click",e=>{
            if(e.target.classList[0]=="popupback"){
                popup.remove();
            }
        });
    });
    
};

const obserclick = element=>{
    let name;
    graph.tree.forEach(e=>{
        if(e._id==element.getAttribute("Oid")){
            name=e.Name
        }
    });
    const inner = `
    <h1 id="box-name" style="align-items: center;font-size: 2rem;">
            ${name} (Branch-Head)
        </h1>
        <h2 class="header" style="display: flex;align-items: center;">
            Child
            <button id="add" class="button0" style="background-color: #fff;border: 1px solid#2131eb;color: #2131eb;margin-left:1rem;height: 1.3rem;padding: 1px 10px ;font-size: 0.7rem;font-weight: 500;">Add</button>
        </h2>
        <div id="child-box" style="width: 100%;display: flex;flex-direction: column;gap: 1rem;height: 70%;overflow: auto;padding: 1rem;">
            
        </div>
        <div class="close">
            X
        </div>
        `;
    [...document.querySelectorAll(".editing-box")].forEach(ele=>{
        ele.remove();
    });
    [...document.querySelectorAll(".nur-box")].forEach(ele=>{
        ele.style.border = "";
        ele.style.filter = "";

    });
    [...document.querySelectorAll(".flex-nur")].forEach(e=> e.style.border = "" );

    element.scrollIntoView({block:"center",behavior:"smooth"});
    scroll_pos.left=window.scrollX;scroll_pos.top=window.scrollY;
    element.style.border = "2px solid black";
    element.style.filter = "brightness(80%)";

    const edit_box = document.createElement("div");
    
    edit_box.classList.add("editing-box");
    edit_box.innerHTML = inner;
    edit_box.querySelector(".close").addEventListener("click",e=>{
        edit_box.remove();
        element.style.border = "";
        element.style.filter = "";
    });
    const child_box = edit_box.querySelector("#child-box");
    graph.tree.forEach(ele=>{
        if(ele._id == element.getAttribute("Oid")){
            ele.child.forEach(em=>{
                const box = document.createElement("div");
                box.classList.add("design-box0");
                
                box.innerHTML = `
                        <div style="filter:drop-shadow(2px 4px 6px black);">
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="10.24"></g><g id="SVGRepo_iconCarrier"> <path style="fill:#ffffff;" d="M343.104,7.215C339.054,2.628,333.231,0,327.111,0H256h-71.111c-6.12,0-11.942,2.628-15.993,7.215 s-5.935,10.692-5.175,16.765l13.238,105.899c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129 c12.223-5.975,25.947-9.338,40.444-9.338c14.497,0,28.221,3.364,40.445,9.337c7.195,3.516,13.855,7.949,19.858,13.129 c7.333,6.327,13.682,13.766,18.739,22.079l13.238-105.899C349.039,17.907,347.155,11.802,343.104,7.215z"></path> <path style="fill:#EFC27B;" d="M335.041,129.877c-5.057-8.314-11.406-15.753-18.739-22.079c-6.003-5.18-12.663-9.614-19.858-13.129 c-12.223-5.973-25.947-9.337-40.444-9.337c-14.497,0-28.221,3.364-40.445,9.337c-7.195,3.516-13.855,7.949-19.858,13.129 c-7.333,6.327-13.682,13.766-18.739,22.079c-8.502,13.979-13.402,30.379-13.402,47.9c0,50.974,41.471,92.444,92.444,92.444 s92.444-41.471,92.444-92.444C348.444,160.256,343.545,143.856,335.041,129.877z"></path> <g> <path style="fill:#ffffff;" d="M433.334,478.044c-0.296-4.188-0.738-8.356-1.326-12.496s-1.32-8.25-2.194-12.326 c-2.187-10.19-5.268-20.163-9.209-29.806c-0.788-1.929-1.611-3.844-2.468-5.746c-1.714-3.803-3.564-7.551-5.55-11.236 c-1.985-3.685-4.106-7.306-6.359-10.859c-3.285-5.18-6.824-10.17-10.598-14.956c-2.517-3.19-5.139-6.29-7.859-9.294 c-8.164-9.011-17.225-17.162-27.042-24.324c-4.908-3.581-10.007-6.915-15.276-9.987c-3.513-2.048-7.101-3.978-10.762-5.787 c-0.006-0.003-0.011-0.007-0.017-0.01c-24.61-12.163-51.079-18.33-78.674-18.33c-27.588,0-54.054,6.164-78.657,18.321 c0,0,0,0-0.001,0c0,0,0,0,0.001,0c-0.004,0.003-0.01,0.004-0.016,0.007c-5.491,2.714-10.823,5.702-15.977,8.947 c-3.436,2.163-6.793,4.442-10.066,6.83c-4.91,3.581-9.63,7.41-14.144,11.47c-10.533,9.473-19.94,20.206-27.996,31.996 c-1.151,1.684-2.274,3.391-3.369,5.117c-18.024,28.415-27.551,61.298-27.551,95.09c0,11.782,9.552,21.333,21.333,21.333h156.447 l0,0h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,486.443,433.628,482.233,433.334,478.044z"></path> <path style="fill:#ffffff;" d="M406.226,395.576c-17.52-27.624-42.258-49.874-71.538-64.348c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.004-0.016,0.007 c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.416-27.55,61.299-27.55,95.091c0,11.782,9.552,21.333,21.333,21.333 h156.447h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,456.875,424.252,423.991,406.226,395.576z M256.003,504.889 c-0.001,0-0.001,0-0.003,0c0.179,0,0.356-0.014,0.533-0.018C256.356,504.875,256.181,504.889,256.003,504.889z"></path> </g> <path style="fill:#fb3c3c;" d="M345.495,343.707c-1.781-5.441-5.675-9.938-10.806-12.48c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494c0.179,0,0.356-0.014,0.533-0.018 c0.319-0.007,0.637-0.011,0.953-0.033c0.006,0,0.011,0,0.017-0.001c7.367-0.519,13.989-4.827,17.428-11.443l1.417-2.726 l11.085-21.333l15.548-29.922l40.694-78.318l0.476-0.916C346.793,355.092,347.278,349.156,345.495,343.707z"></path> <path style="fill:#ffffff;" d="M256,504.889c-7.962,0-15.26-4.433-18.931-11.496l-1.417-2.726l-17.013-32.742l-40.421-77.791 l-9.894-19.039l-0.475-0.916c-2.642-5.087-3.127-11.024-1.344-16.472s5.683-9.95,10.823-12.49c0.004-0.001,0.01-0.004,0.014-0.007 c-0.004,0.003-0.01,0.004-0.016,0.007c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.417-27.55,61.301-27.55,95.093 c0,11.782,9.552,21.333,21.333,21.333h156.447v-7.111C256.001,504.889,256.001,504.889,256,504.889z"></path> <polygon style="fill:#3D6DEB;" points="218.64,457.924 235.652,490.667 224.567,469.333 "></polygon> <g> <path style="fill:#5286FA;" d="M257.486,504.836c-0.316,0.023-0.634,0.026-0.953,0.033 C256.852,504.862,257.171,504.859,257.486,504.836z"></path> <polygon style="fill:#5286FA;" points="287.433,469.333 276.348,490.667 343.673,361.095 302.979,439.411 "></polygon> <path style="fill:#5286FA;" d="M257.503,504.835c7.369-0.519,13.989-4.827,17.428-11.443 C271.492,500.009,264.869,504.317,257.503,504.835z"></path> </g> <path style="fill:#ffffff;" d="M168.896,7.215c-4.05,4.587-5.935,10.692-5.175,16.765l13.238,105.899 c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129c12.223-5.975,25.947-9.338,40.444-9.338V0h-71.111 C178.769,0,172.946,2.628,168.896,7.215z"></path> <path style="fill:#ECB45C;" d="M215.556,94.67c-7.195,3.516-13.855,7.949-19.858,13.129c-7.333,6.327-13.682,13.766-18.739,22.079 c-8.503,13.979-13.403,30.379-13.403,47.9c0,50.974,41.471,92.444,92.444,92.444V85.333 C241.503,85.333,227.779,88.697,215.556,94.67z"></path> <path id="SVGCleanerId_0" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> <g> <path id="SVGCleanerId_0_1_" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> </g> </g></svg>
                        </div>
                        <div>
                            <h2 class="head" style="text-align: start;">${em.Name}</h2>
                            <div style="width: max-content;">Ward : ${em.wardName}</div>
                        </div>
                    `;
                box.addEventListener("click",e=>{
                [...document.querySelector(".tree").querySelectorAll(".nur-box")].forEach(el=>{
                        if(el.getAttribute("Oid")==em._id){
                            el.click();
                        }
                });
                });
                child_box.append(box);
            });
        }
        
    });

    document.querySelector("body").append(edit_box);

    
    edit_box.querySelector("#add").addEventListener("click",e=>{
        document.querySelector("body").style.overflow="hidden";
        const inner = `
        <div class="popupback">
            <div class="content">
                <h1 id="box-name" style="align-items: center;font-size: 2rem;margin-bottom: 1rem;">
                    Add Ward-Leader
                </h1>
                <div class="head">
                    <div class="src-container">
                        <span class="toggle-src">🧐</span>
                        <input type="text" class="inputbox" placeholder="Search ...">    
                    </div>
                </div>
                <div id="user" style="overflow:auto;margin-top:1rem;display: flex;gap: 0.5rem;flex-direction: column;height: 20rem;">
                    
                </div>

            </div>
        </div>`;

        const popup = document.createElement("div");
        popup.classList.add("popup");
        popup.innerHTML = inner;
        document.querySelector("body").append(popup);
        [...popup.querySelectorAll(".src-container .inputbox")].forEach(btn=>{
            btn.addEventListener("input",e=>{
                if(btn.value.length!=0){
                    btn.parentNode.querySelector('.toggle-src').innerHTML="🤓";
                    btn.id="not-empty";
                }else{
                    btn.id="";
                    btn.parentNode.querySelector('.toggle-src').innerHTML="🧐";
                }
            });
            
        });

        graph.users.forEach(em=>{
            const box = document.createElement("div");
            box.classList.add("design-box0");
            
            
            box.innerHTML = `
                        <div style="filter:drop-shadow(2px 4px 6px black);">
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="10.24"></g><g id="SVGRepo_iconCarrier"> <path style="fill:#ffffff;" d="M343.104,7.215C339.054,2.628,333.231,0,327.111,0H256h-71.111c-6.12,0-11.942,2.628-15.993,7.215 s-5.935,10.692-5.175,16.765l13.238,105.899c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129 c12.223-5.975,25.947-9.338,40.444-9.338c14.497,0,28.221,3.364,40.445,9.337c7.195,3.516,13.855,7.949,19.858,13.129 c7.333,6.327,13.682,13.766,18.739,22.079l13.238-105.899C349.039,17.907,347.155,11.802,343.104,7.215z"></path> <path style="fill:#EFC27B;" d="M335.041,129.877c-5.057-8.314-11.406-15.753-18.739-22.079c-6.003-5.18-12.663-9.614-19.858-13.129 c-12.223-5.973-25.947-9.337-40.444-9.337c-14.497,0-28.221,3.364-40.445,9.337c-7.195,3.516-13.855,7.949-19.858,13.129 c-7.333,6.327-13.682,13.766-18.739,22.079c-8.502,13.979-13.402,30.379-13.402,47.9c0,50.974,41.471,92.444,92.444,92.444 s92.444-41.471,92.444-92.444C348.444,160.256,343.545,143.856,335.041,129.877z"></path> <g> <path style="fill:#ffffff;" d="M433.334,478.044c-0.296-4.188-0.738-8.356-1.326-12.496s-1.32-8.25-2.194-12.326 c-2.187-10.19-5.268-20.163-9.209-29.806c-0.788-1.929-1.611-3.844-2.468-5.746c-1.714-3.803-3.564-7.551-5.55-11.236 c-1.985-3.685-4.106-7.306-6.359-10.859c-3.285-5.18-6.824-10.17-10.598-14.956c-2.517-3.19-5.139-6.29-7.859-9.294 c-8.164-9.011-17.225-17.162-27.042-24.324c-4.908-3.581-10.007-6.915-15.276-9.987c-3.513-2.048-7.101-3.978-10.762-5.787 c-0.006-0.003-0.011-0.007-0.017-0.01c-24.61-12.163-51.079-18.33-78.674-18.33c-27.588,0-54.054,6.164-78.657,18.321 c0,0,0,0-0.001,0c0,0,0,0,0.001,0c-0.004,0.003-0.01,0.004-0.016,0.007c-5.491,2.714-10.823,5.702-15.977,8.947 c-3.436,2.163-6.793,4.442-10.066,6.83c-4.91,3.581-9.63,7.41-14.144,11.47c-10.533,9.473-19.94,20.206-27.996,31.996 c-1.151,1.684-2.274,3.391-3.369,5.117c-18.024,28.415-27.551,61.298-27.551,95.09c0,11.782,9.552,21.333,21.333,21.333h156.447 l0,0h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,486.443,433.628,482.233,433.334,478.044z"></path> <path style="fill:#ffffff;" d="M406.226,395.576c-17.52-27.624-42.258-49.874-71.538-64.348c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.004-0.016,0.007 c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.416-27.55,61.299-27.55,95.091c0,11.782,9.552,21.333,21.333,21.333 h156.447h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,456.875,424.252,423.991,406.226,395.576z M256.003,504.889 c-0.001,0-0.001,0-0.003,0c0.179,0,0.356-0.014,0.533-0.018C256.356,504.875,256.181,504.889,256.003,504.889z"></path> </g> <path style="fill:#fb3c3c;" d="M345.495,343.707c-1.781-5.441-5.675-9.938-10.806-12.48c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494c0.179,0,0.356-0.014,0.533-0.018 c0.319-0.007,0.637-0.011,0.953-0.033c0.006,0,0.011,0,0.017-0.001c7.367-0.519,13.989-4.827,17.428-11.443l1.417-2.726 l11.085-21.333l15.548-29.922l40.694-78.318l0.476-0.916C346.793,355.092,347.278,349.156,345.495,343.707z"></path> <path style="fill:#ffffff;" d="M256,504.889c-7.962,0-15.26-4.433-18.931-11.496l-1.417-2.726l-17.013-32.742l-40.421-77.791 l-9.894-19.039l-0.475-0.916c-2.642-5.087-3.127-11.024-1.344-16.472s5.683-9.95,10.823-12.49c0.004-0.001,0.01-0.004,0.014-0.007 c-0.004,0.003-0.01,0.004-0.016,0.007c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.417-27.55,61.301-27.55,95.093 c0,11.782,9.552,21.333,21.333,21.333h156.447v-7.111C256.001,504.889,256.001,504.889,256,504.889z"></path> <polygon style="fill:#3D6DEB;" points="218.64,457.924 235.652,490.667 224.567,469.333 "></polygon> <g> <path style="fill:#5286FA;" d="M257.486,504.836c-0.316,0.023-0.634,0.026-0.953,0.033 C256.852,504.862,257.171,504.859,257.486,504.836z"></path> <polygon style="fill:#5286FA;" points="287.433,469.333 276.348,490.667 343.673,361.095 302.979,439.411 "></polygon> <path style="fill:#5286FA;" d="M257.503,504.835c7.369-0.519,13.989-4.827,17.428-11.443 C271.492,500.009,264.869,504.317,257.503,504.835z"></path> </g> <path style="fill:#ffffff;" d="M168.896,7.215c-4.05,4.587-5.935,10.692-5.175,16.765l13.238,105.899 c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129c12.223-5.975,25.947-9.338,40.444-9.338V0h-71.111 C178.769,0,172.946,2.628,168.896,7.215z"></path> <path style="fill:#ECB45C;" d="M215.556,94.67c-7.195,3.516-13.855,7.949-19.858,13.129c-7.333,6.327-13.682,13.766-18.739,22.079 c-8.503,13.979-13.403,30.379-13.403,47.9c0,50.974,41.471,92.444,92.444,92.444V85.333 C241.503,85.333,227.779,88.697,215.556,94.67z"></path> <path id="SVGCleanerId_0" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> <g> <path id="SVGCleanerId_0_1_" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> </g> </g></svg>
                        </div>
                        <div>
                            <h2 class="head" style="text-align: start;">${em.Name}</h2>
                            <div style="width: max-content;">Ward : ${em.wardName}</div>
                        </div>
                   `;
    
            box.addEventListener("click",async e=>{
                document.querySelector(".loading-container").style.display = "flex";
                
                const res = await fetch("/admin/fromtouser",{method:'POST'
                    ,headers:{'Content-Type': 'application/json'}
                    ,credentials: 'include'
                    ,body:JSON.stringify({
                        from:em._id,
                        to:element.getAttribute("Oid"),
                    })
                    }
                );
                await re();
                document.querySelector(".loading-container").style.display = "";

            });
            popup.querySelector("#user").append(box);
        });
        
        
        popup.addEventListener("click",e=>{
            if(e.target.classList[0]=="popupback"){
                popup.remove();
            }
        });
    });
}


const userclick = element=>{
    [...document.querySelectorAll(".flex-nur")].forEach(e=> e.style.border = "" );
    element.parentNode.querySelector(".flex-nur").style.border = "1px solid black";
    let name;
    graph.users.forEach(e=>{
        if(e._id==element.getAttribute("Oid")){
            name=e.Name
        }
    });
    const inner = `
        <h1 id="box-name" style="align-items: center;font-size: 2rem;">
            ${name} (Ward-Leader)
        </h1>
        <h2 class="header" style="display: flex;align-items: center;">
            Evaluation form
            <button id="edit" class="button0" style="background-color: #fff;border: 1px solid#2131eb;color: #2131eb;margin-left:1rem;height: 1.3rem;padding: 1px 10px ;font-size: 0.7rem;font-weight: 500;">Edit</button>
        </h2>
        <div class="wards" style="display:flex;justify-content:center;align-items: center;flex-direction:column;gap:0.6rem;">
           
        </div>
        <h2 class="header" style="display: flex;align-items: center;">
            Child
            <button id="add" class="button0" style="background-color: #fff;border: 1px solid#2131eb;color: #2131eb;margin-left:1rem;height: 1.3rem;padding: 1px 10px ;font-size: 0.7rem;font-weight: 500;">Add</button>
        </h2>
        <div id="child-box" style="width: 100%;display: flex;flex-direction: column;gap: 1rem;height: 20rem;overflow: auto;padding: 1rem;">
            
        </div>
        
        
        <div class="close">
            X
        </div>
        `;
    [...document.querySelectorAll(".editing-box")].forEach(ele=>{
        ele.remove();
    });
    [...document.querySelectorAll(".nur-box")].forEach(ele=>{
        ele.style.border = "";
        ele.style.filter = "";

    });
    
    element.scrollIntoView({block:"center",behavior:"smooth"});
    scroll_pos.left=window.scrollX;scroll_pos.top=window.scrollY;
    element.style.border = "2px solid black";
    element.style.filter = "brightness(80%)";

    const edit_box = document.createElement("div");
    
    edit_box.classList.add("editing-box");
    edit_box.innerHTML = inner;
    edit_box.querySelector(".close").addEventListener("click",e=>{
        edit_box.remove();
        element.style.border = "";
        element.style.filter = "";
        element.parentNode.querySelector(".flex-nur").style.border = "";

    });
    document.querySelector("body").append(edit_box);

    const child_box = edit_box.querySelector("#child-box");
    graph.tree.forEach(ele=>{
            ele.child.forEach(em=>{
                
                if(element.getAttribute("Oid")==em._id){
                    console.log(em.ward);
                    em.ward.forEach(el=>{
                        graph.wards.forEach(w=>{
                            if(el==w._id){
                                
                                const box = document.createElement("div");
                                box.classList.add("ward");
                                box.style.width = "8rem";
                                box.style.height = "8rem";

                                box.innerHTML = `
                                                    ${w.Name}
                                                `;
                                box.style.backgroundColor = w.color;
                                box.style.color = w.fontColor;
                                edit_box.querySelector(".wards").append(box);
                            }
                        
                        });
                    })
                    
                    
                    
                }
                    em.child.forEach(eq => {
                        
                        if(eq.personnel == element.getAttribute("Oid")){
                            
                            const box = document.createElement("div");
                            box.classList.add("design-box0");
                            let pos;
                            const d = new Date();
                            const time = d.getTime();
                            console.log(graph);
                            for(let i=0;i<graph.Jpos.length;i++){
                                if(time-eq.Date<graph.Jpos[i].yearsOfExperience){
                                    break;
                                }else{
                                    pos = graph.Jpos[i];
                                }
                            }
                            
                            box.innerHTML = `
                                    <div style="height:40%">
                                        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M16.8786 28.3578C18.6048 27.9336 22.007 31.762 23.5343 33.4806L23.5345 33.4808C23.7192 33.6886 23.8764 33.8656 24 34.0004C24.1782 33.8182 24.4239 33.55 24.719 33.2278L24.719 33.2278C26.362 31.4343 29.537 27.9685 31.1214 28.3578C36.5255 29.6858 42 32.3937 42 36.4673V43.0007H6V36.4673C6 32.3937 11.4745 29.6858 16.8786 28.3578ZM34 35H36V37H34V39H32V37H30V35H32V33H34V35Z" fill="#ff4747"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M16.6087 4.38947C18.4727 3.8024 21.4654 3 24 3C26.5346 3 29.5273 3.8024 31.3912 4.38947C33.0421 4.90943 33.7937 6.7084 33.178 8.24763L30.9285 14.8714C30.7265 15.3763 30.1581 15.6273 29.6489 15.4363C25.8753 14.0212 22.1247 14.0212 18.3511 15.4363C17.8419 15.6273 17.2735 15.3763 17.0715 14.8714L14.822 8.24763C14.2063 6.7084 14.9579 4.90943 16.6087 4.38947ZM25 8H27V10H25V12H23V10H21V8H23V6H25V8Z" fill="#ff4747"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M19.3701 13.7497C17.9152 15.0338 17 16.9094 17 19C17 22.866 20.134 26 24 26C27.866 26 31 22.866 31 19C31 16.9094 30.0848 15.0338 28.6299 13.7497L29.9534 12.2502C31.8202 13.8979 33 16.3118 33 19C33 23.9705 28.9706 28 24 28C19.0294 28 15 23.9705 15 19C15 16.3118 16.1798 13.8979 18.0466 12.2502L19.3701 13.7497Z" fill="#ff4747"></path> </g></svg>
                                    </div>
                                    <div>
                                        <h2 class="head" style="text-align: start;">${eq.Name}</h2>
                                        <div style="width: max-content;">Position : ${pos.name}</div>
                                    </div>
                                `;
                            child_box.append(box);

                            box.addEventListener("click",e=>{
                            [...document.querySelector(".tree").querySelectorAll(".nur-box")].forEach(el=>{
                                    if(el.getAttribute("Oid")==eq._id){
                                        el.click();
                                    }
                            });
                            
                            });
                        }
                        
                    });

            });
    
        
    });
    edit_box.querySelector("#add").addEventListener("click",e=>{
        document.querySelector("body").style.overflow="hidden";
        const inner = `
        <div class="popupback">
            <div class="content" style="">
                <h1 id="box-name" style="align-items: center;font-size: 2rem;margin-bottom: 1rem;">
                    Add Nurse to ${element.querySelector("#nur-name").innerHTML}
                </h1>
                <div class="outter" style="margin-top: 1rem;">
                    <div class="design-box2" >
                        <div class="head">Name</div>
                        <div class="value" style="padding:0;">
                            <input  class="inputbox" id="name" placeholder="Name">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <div class="outter" style="margin-top: 1rem;">
                    <div class="design-box2" >
                        <div class="head">Id</div>
                        <div class="value" style="padding:0;">
                            <input  class="inputbox" id="Id" placeholder="Id">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <div class="outter" style="margin: 1rem 0;">
                    <div class="design-box2" >
                        <div class="head">Year</div>
                        <div class="value" style="padding:0;">
                            <input type="number" class="inputbox" id="date" placeholder="Work Years">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <button class="button1">Create Nurse</button>
            </div>
        </div>`;
        const popup = document.createElement("div");
        popup.classList.add("popup");
        popup.innerHTML = inner;
        document.querySelector("body").append(popup);
        //เพิ่ม
        popup.querySelector(".button1").addEventListener("click",async e=>{
            document.querySelector(".loading-container").style.display = "flex";
            const res = await fetch("/admin/createnurse",{method:'POST'
                ,headers:{'Content-Type': 'application/json'}
                ,credentials: 'include'
                ,body:JSON.stringify({Name:popup.querySelector("#name").value,
                    date:popup.querySelector("#date").value,
                    Id:popup.querySelector("#Id").value,
                    to:element.getAttribute("Oid")
                })
                }
            );
            const data = await res.text();
            console.log(data);
            await re();
            document.querySelector(".loading-container").style.display = "";
        });
        
        popup.addEventListener("click",e=>{
            if(e.target.classList[0]=="popupback"){
                popup.remove();
            }
        });
    });



    edit_box.querySelector("#edit").addEventListener("click",e=>{
        document.querySelector("body").style.overflow="hidden";
        const inner = `
        <div class="popupback">
            <div class="content" style="width:60%;height:90%;">
                <h1 id="box-name" style="align-items: center;font-size: 2rem;margin-bottom: 1rem;">
                    Add Form to ${element.querySelector("#nur-name").innerHTML}
                </h1>
                <div class="head">
                    <div class="src-container">
                        <span class="toggle-src">🧐</span>
                        <input type="text" class="inputbox" placeholder="Search ...">    
                    </div>
                </div>
                <div class="head">
                    <h4>Form</h4>
                </div>
                <div style="overflow:scroll;">
                    <div class="wards" id="now-ward" style="overflow:auto;margin-top:1rem;display: flex;gap: 0.5rem;height: 8rem;">
                        
                    </div>
                </div>
                <div class="head">
                    <h4>Other</h4>
                </div>
                <div style="overflow:scroll;">

                    <div class="wards" id="other-ward" style="width:max-content;margin-top:1rem;display: flex;gap: 0.5rem;height: 8rem;">
                        
                    </div>
                </div>
                

            </div>
        </div>`;

        const popup = document.createElement("div");
        popup.classList.add("popup");
        popup.innerHTML = inner;
        document.querySelector("body").append(popup);
        [...popup.querySelectorAll(".src-container .inputbox")].forEach(btn=>{
            btn.addEventListener("input",e=>{
                if(btn.value.length!=0){
                    btn.parentNode.querySelector('.toggle-src').innerHTML="🤓";
                    btn.id="not-empty";
                }else{
                    btn.id="";
                    btn.parentNode.querySelector('.toggle-src').innerHTML="🧐";
                }
            });
            
        });

        graph.users.forEach(user=>{
            if(user._id!=element.getAttribute("Oid")){
                return;
            }
            graph.wards.forEach(em=>{
                let check = false;
                user.ward.forEach(wa=>{
                    if(wa==em._id){

                        const box = document.createElement("div");
                        box.classList.add("ward");
                        box.style.width = "8rem";
                        
                        box.innerHTML = `
                                            ${em.Name}
                                        `;
                        box.style.backgroundColor = em.color;
                        box.style.color = em.fontColor;
                        box.addEventListener("click",async e=>{
                            document.querySelector(".loading-container").style.display = "flex";
                        
        
                            const res = await fetch("/admin/removewardtouse",{method:'POST'
                                ,headers:{'Content-Type': 'application/json'}
                                ,credentials: 'include'
                                ,body:JSON.stringify({
                                    user:element.getAttribute("Oid"),
                                    ward:em._id
                                })
                                }
                            );
                            const data =await res.text();
                            console.log(data);
                            popup.remove();
                            let a = element.getAttribute("Oid");
                            await re();
                            [...document.querySelectorAll(".nur-box")].forEach(ele=>{
                                if(ele.getAttribute("Oid")==a){
                                    ele.click();
                                }
                            })
                            document.querySelector(".loading-container").style.display = "";
                            edit_box.querySelector("#edit").click();
        
                        });
                        popup.querySelector("#now-ward").append(box);
                        check=true;
                    }
                });
                if(!check){
                    console.log(1);
                    const box = document.createElement("div");
                        box.classList.add("ward");
                        box.style.width = "8rem";
                        box.style.height = "8rem";

                        box.innerHTML = `
                                            ${em.Name}
                                        `;
                        box.style.backgroundColor = em.color;
                        box.style.color = em.fontColor;
                        box.addEventListener("click",async e=>{
                            document.querySelector(".loading-container").style.display = "flex";
                        
        
                            const res = await fetch("/admin/addwardtouse",{method:'POST'
                                ,headers:{'Content-Type': 'application/json'}
                                ,credentials: 'include'
                                ,body:JSON.stringify({
                                    user:element.getAttribute("Oid"),
                                    ward:em._id
                                })
                                }
                            );
                            const data =await res.text();
                            console.log(data);
                            popup.remove();
                            let a = element.getAttribute("Oid");
                            await re();
                            [...document.querySelectorAll(".nur-box")].forEach(ele=>{
                                if(ele.getAttribute("Oid")==a){
                                    ele.click();
                                }
                            })
                            document.querySelector(".loading-container").style.display = "";
                            edit_box.querySelector("#edit").click();
        
                        });
                        popup.querySelector("#other-ward").append(box);
                }
            });
            
        });
        
        
        popup.addEventListener("click",e=>{
            if(e.target.classList[0]=="popupback"){
                popup.remove();
            }
        });
    });
};
const createtest = (str,popup)=>{
    const form = popup.querySelector(".form");
    const box = document.createElement("div");
    box.classList.add("form-box");
    box.style.position = "relative";

    form.append(box);
    box.innerHTML=`
    <div id="del" style="width:10px;height:10px;border-radius:5px;background-color:red;position:absolute;top:-5px;right:-5px;"></div>
    <div><input type="text" class="inputbox" id="inp" value="${str}" placeholder="Evaluation"></div>
            <div class="form-choice">
                <label class="choice">
                    <input type="radio" style="display: none;" value="0" id="0">
                    <div class="radio-button"></div>Not practicing
                </label>
                <label class="choice">
                    <input type="radio" style="display: none;" value="1" id="1">
                    <div class="radio-button"></div>Incomplete practice
                </label>
                <label class="choice">
                    <input type="radio" style="display: none;" value="2" id="2">
                    <div class="radio-button"></div>Complete practice
                </label>
                
            </div>
            <div style="width: 100%;">
                <div class="input-container">
                    <input  class="inputbox" placeholder="Comment..."/>
                    <div class="toggle-error"></div>
                    <span class="toggle-error2">!</span>
                </div>
            </div>`;
    
    const choices = box.querySelector(".form-choice");
    [...choices.querySelectorAll(".choice")].forEach(choice=>{
        const choice_input = choice.querySelector("input");
        
        choice_input.addEventListener("input",e=>{
            
            [...choices.querySelectorAll(".choice")].forEach(ch=>{
                const choice_input1 = ch.querySelector("input");
                if( choice_input.value!= choice_input1.value){
                    choice_input1.checked = 0;
                }
            });
        });
        
    });
    return box.querySelector("#inp");
}

const editward = ()=>{
    const popup = document.createElement("div");
    popup.classList.add("popup");
    let inner =  `
        <div class="popupback wardedit">
            <div class="content"  style="width: 60%;height: 90%;position:relative;">
                <button id="add" class="cirbutton" style="width:2rem;height:2rem;font-size:2rem;color:#fff;position:absolute;bottom:10px;right:10px;">
                    <svg viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M7.5 11.25C7.08579 11.25 6.75 11.5858 6.75 12C6.75 12.4142 7.08579 12.75 7.5 12.75V11.25ZM12.5 12.75C12.9142 12.75 13.25 12.4142 13.25 12C13.25 11.5858 12.9142 11.25 12.5 11.25V12.75ZM12.5 11.25C12.0858 11.25 11.75 11.5858 11.75 12C11.75 12.4142 12.0858 12.75 12.5 12.75V11.25ZM17.5 12.75C17.9142 12.75 18.25 12.4142 18.25 12C18.25 11.5858 17.9142 11.25 17.5 11.25V12.75ZM13.25 12C13.25 11.5858 12.9142 11.25 12.5 11.25C12.0858 11.25 11.75 11.5858 11.75 12H13.25ZM11.75 17C11.75 17.4142 12.0858 17.75 12.5 17.75C12.9142 17.75 13.25 17.4142 13.25 17H11.75ZM11.75 12C11.75 12.4142 12.0858 12.75 12.5 12.75C12.9142 12.75 13.25 12.4142 13.25 12H11.75ZM13.25 7C13.25 6.58579 12.9142 6.25 12.5 6.25C12.0858 6.25 11.75 6.58579 11.75 7H13.25ZM7.5 12.75H12.5V11.25H7.5V12.75ZM12.5 12.75H17.5V11.25H12.5V12.75ZM12.5 12H11.75C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12 11.75 12 11.75 12C11.75 12.0001 11.75 12.0001 11.75 12.0001C11.75 12.0001 11.75 12.0001 11.75 12.0001C11.75 12.0001 11.75 12.0001 11.75 12.0001C11.75 12.0001 11.75 12.0001 11.75 12.0001C11.75 12.0001 11.75 12.0001 11.75 12.0002C11.75 12.0002 11.75 12.0002 11.75 12.0002C11.75 12.0002 11.75 12.0002 11.75 12.0002C11.75 12.0002 11.75 12.0002 11.75 12.0003C11.75 12.0003 11.75 12.0003 11.75 12.0003C11.75 12.0003 11.75 12.0003 11.75 12.0003C11.75 12.0004 11.75 12.0004 11.75 12.0004C11.75 12.0004 11.75 12.0004 11.75 12.0005C11.75 12.0005 11.75 12.0005 11.75 12.0005C11.75 12.0005 11.75 12.0006 11.75 12.0006C11.75 12.0006 11.75 12.0006 11.75 12.0007C11.75 12.0007 11.75 12.0007 11.75 12.0007C11.75 12.0008 11.75 12.0008 11.75 12.0008C11.75 12.0008 11.75 12.0009 11.75 12.0009C11.75 12.0009 11.75 12.001 11.75 12.001C11.75 12.001 11.75 12.0011 11.75 12.0011C11.75 12.0011 11.75 12.0012 11.75 12.0012C11.75 12.0013 11.75 12.0013 11.75 12.0013C11.75 12.0014 11.75 12.0014 11.75 12.0015C11.75 12.0015 11.75 12.0016 11.75 12.0016C11.75 12.0016 11.75 12.0017 11.75 12.0017C11.75 12.0018 11.75 12.0018 11.75 12.0019C11.75 12.0019 11.75 12.002 11.75 12.002C11.75 12.0021 11.75 12.0022 11.75 12.0022C11.75 12.0023 11.75 12.0023 11.75 12.0024C11.75 12.0024 11.75 12.0025 11.75 12.0026C11.75 12.0026 11.75 12.0027 11.75 12.0028C11.75 12.0028 11.75 12.0029 11.75 12.003C11.75 12.003 11.75 12.0031 11.75 12.0032C11.75 12.0032 11.75 12.0033 11.75 12.0034C11.75 12.0035 11.75 12.0035 11.75 12.0036C11.75 12.0037 11.75 12.0038 11.75 12.0039C11.75 12.004 11.75 12.004 11.75 12.0041C11.75 12.0042 11.75 12.0043 11.75 12.0044C11.75 12.0045 11.75 12.0046 11.75 12.0047C11.75 12.0047 11.75 12.0048 11.75 12.0049C11.75 12.005 11.75 12.0051 11.75 12.0052C11.75 12.0053 11.75 12.0054 11.75 12.0055C11.75 12.0057 11.75 12.0058 11.75 12.0059C11.75 12.006 11.75 12.0061 11.75 12.0062C11.75 12.0063 11.75 12.0064 11.75 12.0065C11.75 12.0067 11.75 12.0068 11.75 12.0069C11.75 12.007 11.75 12.0071 11.75 12.0073C11.75 12.0074 11.75 12.0075 11.75 12.0077C11.75 12.0078 11.75 12.0079 11.75 12.008C11.75 12.0082 11.75 12.0083 11.75 12.0085C11.75 12.0086 11.75 12.0087 11.75 12.0089C11.75 12.009 11.75 12.0092 11.75 12.0093C11.75 12.0095 11.75 12.0096 11.75 12.0098C11.75 12.0099 11.75 12.0101 11.75 12.0102C11.75 12.0104 11.75 12.0105 11.75 12.0107C11.75 12.0109 11.75 12.011 11.75 12.0112C11.75 12.0114 11.75 12.0115 11.75 12.0117C11.75 12.0119 11.75 12.0121 11.75 12.0122C11.75 12.0124 11.75 12.0126 11.75 12.0128C11.75 12.013 11.75 12.0131 11.75 12.0133C11.75 12.0135 11.75 12.0137 11.75 12.0139C11.75 12.0141 11.75 12.0143 11.75 12.0145C11.75 12.0147 11.75 12.0149 11.75 12.0151C11.75 12.0153 11.75 12.0155 11.75 12.0157C11.75 12.0159 11.75 12.0161 11.75 12.0164C11.75 12.0166 11.75 12.0168 11.75 12.017C11.75 12.0172 11.75 12.0175 11.75 12.0177C11.75 12.0179 11.75 12.0181 11.75 12.0184C11.75 12.0186 11.75 12.0188 11.75 12.0191C11.75 12.0193 11.75 12.0196 11.75 12.0198C11.75 12.02 11.75 12.0203 11.75 12.0205C11.75 12.0208 11.75 12.021 11.75 12.0213C11.75 12.0216 11.75 12.0218 11.75 12.0221C11.75 12.0223 11.75 12.0226 11.75 12.0229C11.75 12.0231 11.75 12.0234 11.75 12.0237C11.75 12.024 11.75 12.0242 11.75 12.0245C11.75 12.0248 11.75 12.0251 11.75 12.0254C11.75 12.0257 11.75 12.026 11.75 12.0263C11.75 12.0266 11.75 12.0269 11.75 12.0272C11.75 12.0275 11.75 12.0278 11.75 12.0281C11.75 12.0284 11.75 12.0287 11.75 12.029C11.75 12.0293 11.75 12.0296 11.75 12.03C11.75 12.0303 11.75 12.0306 11.75 12.0309C11.75 12.0313 11.75 12.0316 11.75 12.0319C11.75 12.0323 11.75 12.0326 11.75 12.033C11.75 12.0333 11.75 12.0336 11.75 12.034C11.75 12.0344 11.75 12.0347 11.75 12.0351C11.75 12.0354 11.75 12.0358 11.75 12.0361C11.75 12.0365 11.75 12.0369 11.75 12.0373C11.75 12.0376 11.75 12.038 11.75 12.0384C11.75 12.0388 11.75 12.0391 11.75 12.0395C11.75 12.0399 11.75 12.0403 11.75 12.0407C11.75 12.0411 11.75 12.0415 11.75 12.0419C11.75 12.0423 11.75 12.0427 11.75 12.0431C11.75 12.0435 11.75 12.044 11.75 12.0444C11.75 12.0448 11.75 12.0452 11.75 12.0456C11.75 12.0461 11.75 12.0465 11.75 12.0469C11.75 12.0474 11.75 12.0478 11.75 12.0482C11.75 12.0487 11.75 12.0491 11.75 12.0496C11.75 12.05 11.75 12.0505 11.75 12.0509C11.75 12.0514 11.75 12.0519 11.75 12.0523C11.75 12.0528 11.75 12.0533 11.75 12.0538C11.75 12.0542 11.75 12.0547 11.75 12.0552C11.75 12.0557 11.75 12.0562 11.75 12.0567C11.75 12.0571 11.75 12.0576 11.75 12.0581C11.75 12.0586 11.75 12.0592 11.75 12.0597C11.75 12.0602 11.75 12.0607 11.75 12.0612C11.75 12.0617 11.75 12.0622 11.75 12.0628C11.75 12.0633 11.75 12.0638 11.75 12.0644C11.75 12.0649 11.75 12.0655 11.75 12.066C11.75 12.0665 11.75 12.0671 11.75 12.0676C11.75 12.0682 11.75 12.0688 11.75 12.0693C11.75 12.0699 11.75 12.0705 11.75 12.071C11.75 12.0716 11.75 12.0722 11.75 12.0728C11.75 12.0733 11.75 12.0739 11.75 12.0745C11.75 12.0751 11.75 12.0757 11.75 12.0763C11.75 12.0769 11.75 12.0775 11.75 12.0781C11.75 12.0787 11.75 12.0794 11.75 12.08C11.75 12.0806 11.75 12.0812 11.75 12.0818C11.75 12.0825 11.75 12.0831 11.75 12.0837C11.75 12.0844 11.75 12.085 11.75 12.0857C11.75 12.0863 11.75 12.087 11.75 12.0876C11.75 12.0883 11.75 12.089 11.75 12.0896C11.75 12.0903 11.75 12.091 11.75 12.0917C11.75 12.0923 11.75 12.093 11.75 12.0937C11.75 12.0944 11.75 12.0951 11.75 12.0958C11.75 12.0965 11.75 12.0972 11.75 12.0979C11.75 12.0986 11.75 12.0993 11.75 12.1C11.75 12.1008 11.75 12.1015 11.75 12.1022C11.75 12.103 11.75 12.1037 11.75 12.1044C11.75 12.1052 11.75 12.1059 11.75 12.1067C11.75 12.1074 11.75 12.1082 11.75 12.1089C11.75 12.1097 11.75 12.1105 11.75 12.1112C11.75 12.112 11.75 12.1128 11.75 12.1136C11.75 12.1144 11.75 12.1151 11.75 12.1159C11.75 12.1167 11.75 12.1175 11.75 12.1183C11.75 12.1191 11.75 12.12 11.75 12.1208C11.75 12.1216 11.75 12.1224 11.75 12.1232C11.75 12.1241 11.75 12.1249 11.75 12.1257C11.75 12.1266 11.75 12.1274 11.75 12.1283C11.75 12.1291 11.75 12.13 11.75 12.1308C11.75 12.1317 11.75 12.1326 11.75 12.1334C11.75 12.1343 11.75 12.1352 11.75 12.1361C11.75 12.1369 11.75 12.1378 11.75 12.1387C11.75 12.1396 11.75 12.1405 11.75 12.1414C11.75 12.1423 11.75 12.1432 11.75 12.1442C11.75 12.1451 11.75 12.146 11.75 12.1469C11.75 12.1479 11.75 12.1488 11.75 12.1497C11.75 12.1507 11.75 12.1516 11.75 12.1526C11.75 12.1535 11.75 12.1545 11.75 12.1555C11.75 12.1564 11.75 12.1574 11.75 12.1584C11.75 12.1594 11.75 12.1603 11.75 12.1613C11.75 12.1623 11.75 12.1633 11.75 12.1643C11.75 12.1653 11.75 12.1663 11.75 12.1673C11.75 12.1684 11.75 12.1694 11.75 12.1704C11.75 12.1714 11.75 12.1725 11.75 12.1735C11.75 12.1745 11.75 12.1756 11.75 12.1766C11.75 12.1777 11.75 12.1787 11.75 12.1798C11.75 12.1809 11.75 12.1819 11.75 12.183C11.75 12.1841 11.75 12.1852 11.75 12.1863C11.75 12.1874 11.75 12.1885 11.75 12.1896C11.75 12.1907 11.75 12.1918 11.75 12.1929C11.75 12.194 11.75 12.1951 11.75 12.1962C11.75 12.1974 11.75 12.1985 11.75 12.1997C11.75 12.2008 11.75 12.2019 11.75 12.2031C11.75 12.2042 11.75 12.2054 11.75 12.2066C11.75 12.2077 11.75 12.2089 11.75 12.2101C11.75 12.2113 11.75 12.2125 11.75 12.2137C11.75 12.2149 11.75 12.2161 11.75 12.2173C11.75 12.2185 11.75 12.2197 11.75 12.2209C11.75 12.2221 11.75 12.2233 11.75 12.2246C11.75 12.2258 11.75 12.2271 11.75 12.2283C11.75 12.2296 11.75 12.2308 11.75 12.2321C11.75 12.2333 11.75 12.2346 11.75 12.2359C11.75 12.2371 11.75 12.2384 11.75 12.2397C11.75 12.241 11.75 12.2423 11.75 12.2436C11.75 12.2449 11.75 12.2462 11.75 12.2475C11.75 12.2488 11.75 12.2502 11.75 12.2515C11.75 12.2528 11.75 12.2542 11.75 12.2555C11.75 12.2569 11.75 12.2582 11.75 12.2596C11.75 12.2609 11.75 12.2623 11.75 12.2637C11.75 12.265 11.75 12.2664 11.75 12.2678C11.75 12.2692 11.75 12.2706 11.75 12.272C11.75 12.2734 11.75 12.2748 11.75 12.2762C11.75 12.2776 11.75 12.2791 11.75 12.2805C11.75 12.2819 11.75 12.2834 11.75 12.2848C11.75 12.2863 11.75 12.2877 11.75 12.2892C11.75 12.2906 11.75 12.2921 11.75 12.2936C11.75 12.2951 11.75 12.2965 11.75 12.298C11.75 12.2995 11.75 12.301 11.75 12.3025C11.75 12.304 11.75 12.3055 11.75 12.3071C11.75 12.3086 11.75 12.3101 11.75 12.3116C11.75 12.3132 11.75 12.3147 11.75 12.3163C11.75 12.3178 11.75 12.3194 11.75 12.3209C11.75 12.3225 11.75 12.3241 11.75 12.3257C11.75 12.3272 11.75 12.3288 11.75 12.3304C11.75 12.332 11.75 12.3336 11.75 12.3352C11.75 12.3368 11.75 12.3385 11.75 12.3401C11.75 12.3417 11.75 12.3434 11.75 12.345C11.75 12.3466 11.75 12.3483 11.75 12.35C11.75 12.3516 11.75 12.3533 11.75 12.355C11.75 12.3566 11.75 12.3583 11.75 12.36C11.75 12.3617 11.75 12.3634 11.75 12.3651C11.75 12.3668 11.75 12.3685 11.75 12.3702C11.75 12.372 11.75 12.3737 11.75 12.3754C11.75 12.3772 11.75 12.3789 11.75 12.3807C11.75 12.3824 11.75 12.3842 11.75 12.3859C11.75 12.3877 11.75 12.3895 11.75 12.3913C11.75 12.3931 11.75 12.3949 11.75 12.3967C11.75 12.3985 11.75 12.4003 11.75 12.4021C11.75 12.4039 11.75 12.4057 11.75 12.4076C11.75 12.4094 11.75 12.4113 11.75 12.4131C11.75 12.415 11.75 12.4168 11.75 12.4187C11.75 12.4206 11.75 12.4224 11.75 12.4243C11.75 12.4262 11.75 12.4281 11.75 12.43C11.75 12.4319 11.75 12.4338 11.75 12.4358C11.75 12.4377 11.75 12.4396 11.75 12.4415C11.75 12.4435 11.75 12.4454 11.75 12.4474C11.75 12.4493 11.75 12.4513 11.75 12.4533C11.75 12.4552 11.75 12.4572 11.75 12.4592C11.75 12.4612 11.75 12.4632 11.75 12.4652C11.75 12.4672 11.75 12.4692 11.75 12.4712C11.75 12.4732 11.75 12.4753 11.75 12.4773C11.75 12.4794 11.75 12.4814 11.75 12.4835C11.75 12.4855 11.75 12.4876 11.75 12.4897C11.75 12.4917 11.75 12.4938 11.75 12.4959C11.75 12.498 11.75 12.5001 11.75 12.5022C11.75 12.5043 11.75 12.5064 11.75 12.5086C11.75 12.5107 11.75 12.5128 11.75 12.515C11.75 12.5171 11.75 12.5193 11.75 12.5214C11.75 12.5236 11.75 12.5258 11.75 12.528C11.75 12.5301 11.75 12.5323 11.75 12.5345C11.75 12.5367 11.75 12.5389 11.75 12.5412C11.75 12.5434 11.75 12.5456 11.75 12.5478C11.75 12.5501 11.75 12.5523 11.75 12.5546C11.75 12.5568 11.75 12.5591 11.75 12.5614C11.75 12.5636 11.75 12.5659 11.75 12.5682C11.75 12.5705 11.75 12.5728 11.75 12.5751C11.75 12.5774 11.75 12.5797 11.75 12.5821C11.75 12.5844 11.75 12.5867 11.75 12.5891C11.75 12.5914 11.75 12.5938 11.75 12.5962C11.75 12.5985 11.75 12.6009 11.75 12.6033C11.75 12.6057 11.75 12.6081 11.75 12.6105C11.75 12.6129 11.75 12.6153 11.75 12.6177C11.75 12.6201 11.75 12.6226 11.75 12.625C11.75 12.6274 11.75 12.6299 11.75 12.6324C11.75 12.6348 11.75 12.6373 11.75 12.6398C11.75 12.6422 11.75 12.6447 11.75 12.6472C11.75 12.6497 11.75 12.6522 11.75 12.6548C11.75 12.6573 11.75 12.6598 11.75 12.6623C11.75 12.6649 11.75 12.6674 11.75 12.67C11.75 12.6725 11.75 12.6751 11.75 12.6777C11.75 12.6803 11.75 12.6828 11.75 12.6854C11.75 12.688 11.75 12.6906 11.75 12.6933C11.75 12.6959 11.75 12.6985 11.75 12.7011C11.75 12.7038 11.75 12.7064 11.75 12.7091C11.75 12.7117 11.75 12.7144 11.75 12.7171C11.75 12.7198 11.75 12.7224 11.75 12.7251C11.75 12.7278 11.75 12.7305 11.75 12.7332C11.75 12.736 11.75 12.7387 11.75 12.7414C11.75 12.7442 11.75 12.7469 11.75 12.7497C11.75 12.7524 11.75 12.7552 11.75 12.758C11.75 12.7607 11.75 12.7635 11.75 12.7663C11.75 12.7691 11.75 12.7719 11.75 12.7747C11.75 12.7776 11.75 12.7804 11.75 12.7832C11.75 12.7861 11.75 12.7889 11.75 12.7918C11.75 12.7946 11.75 12.7975 11.75 12.8004C11.75 12.8033 11.75 12.8061 11.75 12.809C11.75 12.8119 11.75 12.8149 11.75 12.8178C11.75 12.8207 11.75 12.8236 11.75 12.8266C11.75 12.8295 11.75 12.8325 11.75 12.8354C11.75 12.8384 11.75 12.8414 11.75 12.8443C11.75 12.8473 11.75 12.8503 11.75 12.8533C11.75 12.8563 11.75 12.8593 11.75 12.8624C11.75 12.8654 11.75 12.8684 11.75 12.8715C11.75 12.8745 11.75 12.8776 11.75 12.8807C11.75 12.8837 11.75 12.8868 11.75 12.8899C11.75 12.893 11.75 12.8961 11.75 12.8992C11.75 12.9023 11.75 12.9054 11.75 12.9086C11.75 12.9117 11.75 12.9148 11.75 12.918C11.75 12.9211 11.75 12.9243 11.75 12.9275C11.75 12.9307 11.75 12.9339 11.75 12.9371C11.75 12.9402 11.75 12.9435 11.75 12.9467C11.75 12.9499 11.75 12.9531 11.75 12.9564C11.75 12.9596 11.75 12.9629 11.75 12.9661C11.75 12.9694 11.75 12.9727 11.75 12.976C11.75 12.9792 11.75 12.9825 11.75 12.9858C11.75 12.9892 11.75 12.9925 11.75 12.9958C11.75 12.9991 11.75 13.0025 11.75 13.0058C11.75 13.0092 11.75 13.0125 11.75 13.0159C11.75 13.0193 11.75 13.0227 11.75 13.0261C11.75 13.0295 11.75 13.0329 11.75 13.0363C11.75 13.0397 11.75 13.0432 11.75 13.0466C11.75 13.05 11.75 13.0535 11.75 13.057C11.75 13.0604 11.75 13.0639 11.75 13.0674C11.75 13.0709 11.75 13.0744 11.75 13.0779C11.75 13.0814 11.75 13.0849 11.75 13.0885C11.75 13.092 11.75 13.0955 11.75 13.0991C11.75 13.1027 11.75 13.1062 11.75 13.1098C11.75 13.1134 11.75 13.117 11.75 13.1206C11.75 13.1242 11.75 13.1278 11.75 13.1314C11.75 13.135 11.75 13.1387 11.75 13.1423C11.75 13.146 11.75 13.1496 11.75 13.1533C11.75 13.157 11.75 13.1607 11.75 13.1644C11.75 13.1681 11.75 13.1718 11.75 13.1755C11.75 13.1792 11.75 13.1829 11.75 13.1867C11.75 13.1904 11.75 13.1942 11.75 13.198C11.75 13.2017 11.75 13.2055 11.75 13.2093C11.75 13.2131 11.75 13.2169 11.75 13.2207C11.75 13.2245 11.75 13.2283 11.75 13.2322C11.75 13.236 11.75 13.2399 11.75 13.2437C11.75 13.2476 11.75 13.2515 11.75 13.2554C11.75 13.2592 11.75 13.2631 11.75 13.2671C11.75 13.271 11.75 13.2749 11.75 13.2788C11.75 13.2828 11.75 13.2867 11.75 13.2907C11.75 13.2946 11.75 13.2986 11.75 13.3026C11.75 13.3066 11.75 13.3106 11.75 13.3146C11.75 13.3186 11.75 13.3226 11.75 13.3266C11.75 13.3307 11.75 13.3347 11.75 13.3388C11.75 13.3428 11.75 13.3469 11.75 13.351C11.75 13.355 11.75 13.3591 11.75 13.3632C11.75 13.3674 11.75 13.3715 11.75 13.3756C11.75 13.3797 11.75 13.3839 11.75 13.388C11.75 13.3922 11.75 13.3964 11.75 13.4005C11.75 13.4047 11.75 13.4089 11.75 13.4131C11.75 13.4173 11.75 13.4215 11.75 13.4258C11.75 13.43 11.75 13.4342 11.75 13.4385C11.75 13.4428 11.75 13.447 11.75 13.4513C11.75 13.4556 11.75 13.4599 11.75 13.4642C11.75 13.4685 11.75 13.4728 11.75 13.4771C11.75 13.4815 11.75 13.4858 11.75 13.4902C11.75 13.4945 11.75 13.4989 11.75 13.5033C11.75 13.5077 11.75 13.5121 11.75 13.5165C11.75 13.5209 11.75 13.5253 11.75 13.5297C11.75 13.5342 11.75 13.5386 11.75 13.5431C11.75 13.5475 11.75 13.552 11.75 13.5565C11.75 13.561 11.75 13.5655 11.75 13.57C11.75 13.5745 11.75 13.579 11.75 13.5836C11.75 13.5881 11.75 13.5927 11.75 13.5972C11.75 13.6018 11.75 13.6064 11.75 13.6109C11.75 13.6155 11.75 13.6201 11.75 13.6248C11.75 13.6294 11.75 13.634 11.75 13.6386C11.75 13.6433 11.75 13.6479 11.75 13.6526C11.75 13.6573 11.75 13.662 11.75 13.6667C11.75 13.6713 11.75 13.6761 11.75 13.6808C11.75 13.6855 11.75 13.6902 11.75 13.695C11.75 13.6997 11.75 13.7045 11.75 13.7093C11.75 13.714 11.75 13.7188 11.75 13.7236C11.75 13.7284 11.75 13.7332 11.75 13.7381C11.75 13.7429 11.75 13.7477 11.75 13.7526C11.75 13.7575 11.75 13.7623 11.75 13.7672C11.75 13.7721 11.75 13.777 11.75 13.7819C11.75 13.7868 11.75 13.7917 11.75 13.7967C11.75 13.8016 11.75 13.8065 11.75 13.8115C11.75 13.8165 11.75 13.8214 11.75 13.8264C11.75 13.8314 11.75 13.8364 11.75 13.8414C11.75 13.8465 11.75 13.8515 11.75 13.8565C11.75 13.8616 11.75 13.8666 11.75 13.8717C11.75 13.8768 11.75 13.8819 11.75 13.887C11.75 13.8921 11.75 13.8972 11.75 13.9023C11.75 13.9074 11.75 13.9126 11.75 13.9177C11.75 13.9229 11.75 13.9281 11.75 13.9332C11.75 13.9384 11.75 13.9436 11.75 13.9488C11.75 13.954 11.75 13.9593 11.75 13.9645C11.75 13.9697 11.75 13.975 11.75 13.9803C11.75 13.9855 11.75 13.9908 11.75 13.9961C11.75 14.0014 11.75 14.0067 11.75 14.012C11.75 14.0174 11.75 14.0227 11.75 14.028C11.75 14.0334 11.75 14.0388 11.75 14.0441C11.75 14.0495 11.75 14.0549 11.75 14.0603C11.75 14.0657 11.75 14.0712 11.75 14.0766C11.75 14.082 11.75 14.0875 11.75 14.0929C11.75 14.0984 11.75 14.1039 11.75 14.1094C11.75 14.1149 11.75 14.1204 11.75 14.1259C11.75 14.1314 11.75 14.137 11.75 14.1425C11.75 14.1481 11.75 14.1536 11.75 14.1592C11.75 14.1648 11.75 14.1704 11.75 14.176C11.75 14.1816 11.75 14.1872 11.75 14.1929C11.75 14.1985 11.75 14.2041 11.75 14.2098C11.75 14.2155 11.75 14.2212 11.75 14.2268C11.75 14.2325 11.75 14.2383 11.75 14.244C11.75 14.2497 11.75 14.2554 11.75 14.2612C11.75 14.2669 11.75 14.2727 11.75 14.2785C11.75 14.2843 11.75 14.2901 11.75 14.2959C11.75 14.3017 11.75 14.3075 11.75 14.3134C11.75 14.3192 11.75 14.3251 11.75 14.3309C11.75 14.3368 11.75 14.3427 11.75 14.3486C11.75 14.3545 11.75 14.3604 11.75 14.3663C11.75 14.3723 11.75 14.3782 11.75 14.3842C11.75 14.3901 11.75 14.3961 11.75 14.4021C11.75 14.4081 11.75 14.4141 11.75 14.4201C11.75 14.4261 11.75 14.4322 11.75 14.4382C11.75 14.4443 11.75 14.4503 11.75 14.4564C11.75 14.4625 11.75 14.4686 11.75 14.4747C11.75 14.4808 11.75 14.487 11.75 14.4931C11.75 14.4992 11.75 14.5054 11.75 14.5116C11.75 14.5177 11.75 14.5239 11.75 14.5301C11.75 14.5363 11.75 14.5425 11.75 14.5488C11.75 14.555 11.75 14.5612 11.75 14.5675C11.75 14.5738 11.75 14.58 11.75 14.5863C11.75 14.5926 11.75 14.5989 11.75 14.6053C11.75 14.6116 11.75 14.6179 11.75 14.6243C11.75 14.6306 11.75 14.637 11.75 14.6434C11.75 14.6498 11.75 14.6562 11.75 14.6626C11.75 14.669 11.75 14.6754 11.75 14.6819C11.75 14.6883 11.75 14.6948 11.75 14.7013C11.75 14.7077 11.75 14.7142 11.75 14.7208C11.75 14.7273 11.75 14.7338 11.75 14.7403C11.75 14.7469 11.75 14.7534 11.75 14.76C11.75 14.7666 11.75 14.7732 11.75 14.7798C11.75 14.7864 11.75 14.793 11.75 14.7996C11.75 14.8062 11.75 14.8129 11.75 14.8196C11.75 14.8262 11.75 14.8329 11.75 14.8396C11.75 14.8463 11.75 14.853 11.75 14.8597C11.75 14.8665 11.75 14.8732 11.75 14.88C11.75 14.8867 11.75 14.8935 11.75 14.9003C11.75 14.9071 11.75 14.9139 11.75 14.9207C11.75 14.9276 11.75 14.9344 11.75 14.9413C11.75 14.9481 11.75 14.955 11.75 14.9619C11.75 14.9688 11.75 14.9757 11.75 14.9826C11.75 14.9895 11.75 14.9964 11.75 15.0034C11.75 15.0103 11.75 15.0173 11.75 15.0243C11.75 15.0313 11.75 15.0383 11.75 15.0453C11.75 15.0523 11.75 15.0593 11.75 15.0664C11.75 15.0734 11.75 15.0805 11.75 15.0876C11.75 15.0947 11.75 15.1018 11.75 15.1089C11.75 15.116 11.75 15.1231 11.75 15.1303C11.75 15.1374 11.75 15.1446 11.75 15.1518C11.75 15.1589 11.75 15.1661 11.75 15.1734C11.75 15.1806 11.75 15.1878 11.75 15.195C11.75 15.2023 11.75 15.2095 11.75 15.2168C11.75 15.2241 11.75 15.2314 11.75 15.2387C11.75 15.246 11.75 15.2533 11.75 15.2607C11.75 15.268 11.75 15.2754 11.75 15.2828C11.75 15.2901 11.75 15.2975 11.75 15.3049C11.75 15.3124 11.75 15.3198 11.75 15.3272C11.75 15.3347 11.75 15.3421 11.75 15.3496C11.75 15.3571 11.75 15.3646 11.75 15.3721C11.75 15.3796 11.75 15.3871 11.75 15.3947C11.75 15.4022 11.75 15.4098 11.75 15.4174C11.75 15.4249 11.75 15.4325 11.75 15.4401C11.75 15.4477 11.75 15.4554 11.75 15.463C11.75 15.4707 11.75 15.4783 11.75 15.486C11.75 15.4937 11.75 15.5014 11.75 15.5091C11.75 15.5168 11.75 15.5245 11.75 15.5323C11.75 15.54 11.75 15.5478 11.75 15.5556C11.75 15.5633 11.75 15.5711 11.75 15.579C11.75 15.5868 11.75 15.5946 11.75 15.6025C11.75 15.6103 11.75 15.6182 11.75 15.626C11.75 15.6339 11.75 15.6418 11.75 15.6497C11.75 15.6577 11.75 15.6656 11.75 15.6736C11.75 15.6815 11.75 15.6895 11.75 15.6975C11.75 15.7054 11.75 15.7134 11.75 15.7215C11.75 15.7295 11.75 15.7375 11.75 15.7456C11.75 15.7536 11.75 15.7617 11.75 15.7698C11.75 15.7779 11.75 15.786 11.75 15.7941C11.75 15.8022 11.75 15.8104 11.75 15.8185C11.75 15.8267 11.75 15.8349 11.75 15.8431C11.75 15.8513 11.75 15.8595 11.75 15.8677C11.75 15.8759 11.75 15.8842 11.75 15.8924C11.75 15.9007 11.75 15.909 11.75 15.9173C11.75 15.9256 11.75 15.9339 11.75 15.9422C11.75 15.9506 11.75 15.9589 11.75 15.9673C11.75 15.9757 11.75 15.9841 11.75 15.9925C11.75 16.0009 11.75 16.0093 11.75 16.0177C11.75 16.0262 11.75 16.0346 11.75 16.0431C11.75 16.0516 11.75 16.0601 11.75 16.0686C11.75 16.0771 11.75 16.0856 11.75 16.0942C11.75 16.1027 11.75 16.1113 11.75 16.1199C11.75 16.1285 11.75 16.1371 11.75 16.1457C11.75 16.1543 11.75 16.1629 11.75 16.1716C11.75 16.1802 11.75 16.1889 11.75 16.1976C11.75 16.2063 11.75 16.215 11.75 16.2237C11.75 16.2325 11.75 16.2412 11.75 16.25C11.75 16.2587 11.75 16.2675 11.75 16.2763C11.75 16.2851 11.75 16.2939 11.75 16.3028C11.75 16.3116 11.75 16.3204 11.75 16.3293C11.75 16.3382 11.75 16.3471 11.75 16.356C11.75 16.3649 11.75 16.3738 11.75 16.3828C11.75 16.3917 11.75 16.4007 11.75 16.4097C11.75 16.4186 11.75 16.4276 11.75 16.4367C11.75 16.4457 11.75 16.4547 11.75 16.4638C11.75 16.4728 11.75 16.4819 11.75 16.491C11.75 16.5001 11.75 16.5092 11.75 16.5183C11.75 16.5274 11.75 16.5366 11.75 16.5457C11.75 16.5549 11.75 16.5641 11.75 16.5733C11.75 16.5825 11.75 16.5917 11.75 16.601C11.75 16.6102 11.75 16.6195 11.75 16.6287C11.75 16.638 11.75 16.6473 11.75 16.6566C11.75 16.6659 11.75 16.6753 11.75 16.6846C11.75 16.694 11.75 16.7033 11.75 16.7127C11.75 16.7221 11.75 16.7315 11.75 16.7409C11.75 16.7504 11.75 16.7598 11.75 16.7693C11.75 16.7787 11.75 16.7882 11.75 16.7977C11.75 16.8072 11.75 16.8167 11.75 16.8263C11.75 16.8358 11.75 16.8454 11.75 16.8549C11.75 16.8645 11.75 16.8741 11.75 16.8837C11.75 16.8933 11.75 16.903 11.75 16.9126C11.75 16.9223 11.75 16.9319 11.75 16.9416C11.75 16.9513 11.75 16.961 11.75 16.9708C11.75 16.9805 11.75 16.9902 11.75 17H13.25C13.25 16.9902 13.25 16.9805 13.25 16.9708C13.25 16.961 13.25 16.9513 13.25 16.9416C13.25 16.9319 13.25 16.9223 13.25 16.9126C13.25 16.903 13.25 16.8933 13.25 16.8837C13.25 16.8741 13.25 16.8645 13.25 16.8549C13.25 16.8454 13.25 16.8358 13.25 16.8263C13.25 16.8167 13.25 16.8072 13.25 16.7977C13.25 16.7882 13.25 16.7787 13.25 16.7693C13.25 16.7598 13.25 16.7504 13.25 16.7409C13.25 16.7315 13.25 16.7221 13.25 16.7127C13.25 16.7033 13.25 16.694 13.25 16.6846C13.25 16.6753 13.25 16.6659 13.25 16.6566C13.25 16.6473 13.25 16.638 13.25 16.6287C13.25 16.6195 13.25 16.6102 13.25 16.601C13.25 16.5917 13.25 16.5825 13.25 16.5733C13.25 16.5641 13.25 16.5549 13.25 16.5457C13.25 16.5366 13.25 16.5274 13.25 16.5183C13.25 16.5092 13.25 16.5001 13.25 16.491C13.25 16.4819 13.25 16.4728 13.25 16.4638C13.25 16.4547 13.25 16.4457 13.25 16.4367C13.25 16.4276 13.25 16.4186 13.25 16.4097C13.25 16.4007 13.25 16.3917 13.25 16.3828C13.25 16.3738 13.25 16.3649 13.25 16.356C13.25 16.3471 13.25 16.3382 13.25 16.3293C13.25 16.3204 13.25 16.3116 13.25 16.3028C13.25 16.2939 13.25 16.2851 13.25 16.2763C13.25 16.2675 13.25 16.2587 13.25 16.25C13.25 16.2412 13.25 16.2325 13.25 16.2237C13.25 16.215 13.25 16.2063 13.25 16.1976C13.25 16.1889 13.25 16.1802 13.25 16.1716C13.25 16.1629 13.25 16.1543 13.25 16.1457C13.25 16.1371 13.25 16.1285 13.25 16.1199C13.25 16.1113 13.25 16.1027 13.25 16.0942C13.25 16.0856 13.25 16.0771 13.25 16.0686C13.25 16.0601 13.25 16.0516 13.25 16.0431C13.25 16.0346 13.25 16.0262 13.25 16.0177C13.25 16.0093 13.25 16.0009 13.25 15.9925C13.25 15.9841 13.25 15.9757 13.25 15.9673C13.25 15.9589 13.25 15.9506 13.25 15.9422C13.25 15.9339 13.25 15.9256 13.25 15.9173C13.25 15.909 13.25 15.9007 13.25 15.8924C13.25 15.8842 13.25 15.8759 13.25 15.8677C13.25 15.8595 13.25 15.8513 13.25 15.8431C13.25 15.8349 13.25 15.8267 13.25 15.8185C13.25 15.8104 13.25 15.8022 13.25 15.7941C13.25 15.786 13.25 15.7779 13.25 15.7698C13.25 15.7617 13.25 15.7536 13.25 15.7456C13.25 15.7375 13.25 15.7295 13.25 15.7215C13.25 15.7134 13.25 15.7054 13.25 15.6975C13.25 15.6895 13.25 15.6815 13.25 15.6736C13.25 15.6656 13.25 15.6577 13.25 15.6497C13.25 15.6418 13.25 15.6339 13.25 15.626C13.25 15.6182 13.25 15.6103 13.25 15.6025C13.25 15.5946 13.25 15.5868 13.25 15.579C13.25 15.5711 13.25 15.5633 13.25 15.5556C13.25 15.5478 13.25 15.54 13.25 15.5323C13.25 15.5245 13.25 15.5168 13.25 15.5091C13.25 15.5014 13.25 15.4937 13.25 15.486C13.25 15.4783 13.25 15.4707 13.25 15.463C13.25 15.4554 13.25 15.4477 13.25 15.4401C13.25 15.4325 13.25 15.4249 13.25 15.4174C13.25 15.4098 13.25 15.4022 13.25 15.3947C13.25 15.3871 13.25 15.3796 13.25 15.3721C13.25 15.3646 13.25 15.3571 13.25 15.3496C13.25 15.3421 13.25 15.3347 13.25 15.3272C13.25 15.3198 13.25 15.3124 13.25 15.3049C13.25 15.2975 13.25 15.2901 13.25 15.2828C13.25 15.2754 13.25 15.268 13.25 15.2607C13.25 15.2533 13.25 15.246 13.25 15.2387C13.25 15.2314 13.25 15.2241 13.25 15.2168C13.25 15.2095 13.25 15.2023 13.25 15.195C13.25 15.1878 13.25 15.1806 13.25 15.1734C13.25 15.1661 13.25 15.1589 13.25 15.1518C13.25 15.1446 13.25 15.1374 13.25 15.1303C13.25 15.1231 13.25 15.116 13.25 15.1089C13.25 15.1018 13.25 15.0947 13.25 15.0876C13.25 15.0805 13.25 15.0734 13.25 15.0664C13.25 15.0593 13.25 15.0523 13.25 15.0453C13.25 15.0383 13.25 15.0313 13.25 15.0243C13.25 15.0173 13.25 15.0103 13.25 15.0034C13.25 14.9964 13.25 14.9895 13.25 14.9826C13.25 14.9757 13.25 14.9688 13.25 14.9619C13.25 14.955 13.25 14.9481 13.25 14.9413C13.25 14.9344 13.25 14.9276 13.25 14.9207C13.25 14.9139 13.25 14.9071 13.25 14.9003C13.25 14.8935 13.25 14.8867 13.25 14.88C13.25 14.8732 13.25 14.8665 13.25 14.8597C13.25 14.853 13.25 14.8463 13.25 14.8396C13.25 14.8329 13.25 14.8262 13.25 14.8196C13.25 14.8129 13.25 14.8062 13.25 14.7996C13.25 14.793 13.25 14.7864 13.25 14.7798C13.25 14.7732 13.25 14.7666 13.25 14.76C13.25 14.7534 13.25 14.7469 13.25 14.7403C13.25 14.7338 13.25 14.7273 13.25 14.7208C13.25 14.7142 13.25 14.7077 13.25 14.7013C13.25 14.6948 13.25 14.6883 13.25 14.6819C13.25 14.6754 13.25 14.669 13.25 14.6626C13.25 14.6562 13.25 14.6498 13.25 14.6434C13.25 14.637 13.25 14.6306 13.25 14.6243C13.25 14.6179 13.25 14.6116 13.25 14.6053C13.25 14.5989 13.25 14.5926 13.25 14.5863C13.25 14.58 13.25 14.5738 13.25 14.5675C13.25 14.5612 13.25 14.555 13.25 14.5488C13.25 14.5425 13.25 14.5363 13.25 14.5301C13.25 14.5239 13.25 14.5177 13.25 14.5116C13.25 14.5054 13.25 14.4992 13.25 14.4931C13.25 14.487 13.25 14.4808 13.25 14.4747C13.25 14.4686 13.25 14.4625 13.25 14.4564C13.25 14.4503 13.25 14.4443 13.25 14.4382C13.25 14.4322 13.25 14.4261 13.25 14.4201C13.25 14.4141 13.25 14.4081 13.25 14.4021C13.25 14.3961 13.25 14.3901 13.25 14.3842C13.25 14.3782 13.25 14.3723 13.25 14.3663C13.25 14.3604 13.25 14.3545 13.25 14.3486C13.25 14.3427 13.25 14.3368 13.25 14.3309C13.25 14.3251 13.25 14.3192 13.25 14.3134C13.25 14.3075 13.25 14.3017 13.25 14.2959C13.25 14.2901 13.25 14.2843 13.25 14.2785C13.25 14.2727 13.25 14.2669 13.25 14.2612C13.25 14.2554 13.25 14.2497 13.25 14.244C13.25 14.2383 13.25 14.2325 13.25 14.2268C13.25 14.2212 13.25 14.2155 13.25 14.2098C13.25 14.2041 13.25 14.1985 13.25 14.1929C13.25 14.1872 13.25 14.1816 13.25 14.176C13.25 14.1704 13.25 14.1648 13.25 14.1592C13.25 14.1536 13.25 14.1481 13.25 14.1425C13.25 14.137 13.25 14.1314 13.25 14.1259C13.25 14.1204 13.25 14.1149 13.25 14.1094C13.25 14.1039 13.25 14.0984 13.25 14.0929C13.25 14.0875 13.25 14.082 13.25 14.0766C13.25 14.0712 13.25 14.0657 13.25 14.0603C13.25 14.0549 13.25 14.0495 13.25 14.0441C13.25 14.0388 13.25 14.0334 13.25 14.028C13.25 14.0227 13.25 14.0174 13.25 14.012C13.25 14.0067 13.25 14.0014 13.25 13.9961C13.25 13.9908 13.25 13.9855 13.25 13.9803C13.25 13.975 13.25 13.9697 13.25 13.9645C13.25 13.9593 13.25 13.954 13.25 13.9488C13.25 13.9436 13.25 13.9384 13.25 13.9332C13.25 13.9281 13.25 13.9229 13.25 13.9177C13.25 13.9126 13.25 13.9074 13.25 13.9023C13.25 13.8972 13.25 13.8921 13.25 13.887C13.25 13.8819 13.25 13.8768 13.25 13.8717C13.25 13.8666 13.25 13.8616 13.25 13.8565C13.25 13.8515 13.25 13.8465 13.25 13.8414C13.25 13.8364 13.25 13.8314 13.25 13.8264C13.25 13.8214 13.25 13.8165 13.25 13.8115C13.25 13.8065 13.25 13.8016 13.25 13.7967C13.25 13.7917 13.25 13.7868 13.25 13.7819C13.25 13.777 13.25 13.7721 13.25 13.7672C13.25 13.7623 13.25 13.7575 13.25 13.7526C13.25 13.7477 13.25 13.7429 13.25 13.7381C13.25 13.7332 13.25 13.7284 13.25 13.7236C13.25 13.7188 13.25 13.714 13.25 13.7093C13.25 13.7045 13.25 13.6997 13.25 13.695C13.25 13.6902 13.25 13.6855 13.25 13.6808C13.25 13.6761 13.25 13.6713 13.25 13.6667C13.25 13.662 13.25 13.6573 13.25 13.6526C13.25 13.6479 13.25 13.6433 13.25 13.6386C13.25 13.634 13.25 13.6294 13.25 13.6248C13.25 13.6201 13.25 13.6155 13.25 13.6109C13.25 13.6064 13.25 13.6018 13.25 13.5972C13.25 13.5927 13.25 13.5881 13.25 13.5836C13.25 13.579 13.25 13.5745 13.25 13.57C13.25 13.5655 13.25 13.561 13.25 13.5565C13.25 13.552 13.25 13.5475 13.25 13.5431C13.25 13.5386 13.25 13.5342 13.25 13.5297C13.25 13.5253 13.25 13.5209 13.25 13.5165C13.25 13.5121 13.25 13.5077 13.25 13.5033C13.25 13.4989 13.25 13.4945 13.25 13.4902C13.25 13.4858 13.25 13.4815 13.25 13.4771C13.25 13.4728 13.25 13.4685 13.25 13.4642C13.25 13.4599 13.25 13.4556 13.25 13.4513C13.25 13.447 13.25 13.4428 13.25 13.4385C13.25 13.4342 13.25 13.43 13.25 13.4258C13.25 13.4215 13.25 13.4173 13.25 13.4131C13.25 13.4089 13.25 13.4047 13.25 13.4005C13.25 13.3964 13.25 13.3922 13.25 13.388C13.25 13.3839 13.25 13.3797 13.25 13.3756C13.25 13.3715 13.25 13.3674 13.25 13.3632C13.25 13.3591 13.25 13.355 13.25 13.351C13.25 13.3469 13.25 13.3428 13.25 13.3388C13.25 13.3347 13.25 13.3307 13.25 13.3266C13.25 13.3226 13.25 13.3186 13.25 13.3146C13.25 13.3106 13.25 13.3066 13.25 13.3026C13.25 13.2986 13.25 13.2946 13.25 13.2907C13.25 13.2867 13.25 13.2828 13.25 13.2788C13.25 13.2749 13.25 13.271 13.25 13.2671C13.25 13.2631 13.25 13.2592 13.25 13.2554C13.25 13.2515 13.25 13.2476 13.25 13.2437C13.25 13.2399 13.25 13.236 13.25 13.2322C13.25 13.2283 13.25 13.2245 13.25 13.2207C13.25 13.2169 13.25 13.2131 13.25 13.2093C13.25 13.2055 13.25 13.2017 13.25 13.198C13.25 13.1942 13.25 13.1904 13.25 13.1867C13.25 13.1829 13.25 13.1792 13.25 13.1755C13.25 13.1718 13.25 13.1681 13.25 13.1644C13.25 13.1607 13.25 13.157 13.25 13.1533C13.25 13.1496 13.25 13.146 13.25 13.1423C13.25 13.1387 13.25 13.135 13.25 13.1314C13.25 13.1278 13.25 13.1242 13.25 13.1206C13.25 13.117 13.25 13.1134 13.25 13.1098C13.25 13.1062 13.25 13.1027 13.25 13.0991C13.25 13.0955 13.25 13.092 13.25 13.0885C13.25 13.0849 13.25 13.0814 13.25 13.0779C13.25 13.0744 13.25 13.0709 13.25 13.0674C13.25 13.0639 13.25 13.0604 13.25 13.057C13.25 13.0535 13.25 13.05 13.25 13.0466C13.25 13.0432 13.25 13.0397 13.25 13.0363C13.25 13.0329 13.25 13.0295 13.25 13.0261C13.25 13.0227 13.25 13.0193 13.25 13.0159C13.25 13.0125 13.25 13.0092 13.25 13.0058C13.25 13.0025 13.25 12.9991 13.25 12.9958C13.25 12.9925 13.25 12.9892 13.25 12.9858C13.25 12.9825 13.25 12.9792 13.25 12.976C13.25 12.9727 13.25 12.9694 13.25 12.9661C13.25 12.9629 13.25 12.9596 13.25 12.9564C13.25 12.9531 13.25 12.9499 13.25 12.9467C13.25 12.9435 13.25 12.9402 13.25 12.9371C13.25 12.9339 13.25 12.9307 13.25 12.9275C13.25 12.9243 13.25 12.9211 13.25 12.918C13.25 12.9148 13.25 12.9117 13.25 12.9086C13.25 12.9054 13.25 12.9023 13.25 12.8992C13.25 12.8961 13.25 12.893 13.25 12.8899C13.25 12.8868 13.25 12.8837 13.25 12.8807C13.25 12.8776 13.25 12.8745 13.25 12.8715C13.25 12.8684 13.25 12.8654 13.25 12.8624C13.25 12.8593 13.25 12.8563 13.25 12.8533C13.25 12.8503 13.25 12.8473 13.25 12.8443C13.25 12.8414 13.25 12.8384 13.25 12.8354C13.25 12.8325 13.25 12.8295 13.25 12.8266C13.25 12.8236 13.25 12.8207 13.25 12.8178C13.25 12.8149 13.25 12.8119 13.25 12.809C13.25 12.8061 13.25 12.8033 13.25 12.8004C13.25 12.7975 13.25 12.7946 13.25 12.7918C13.25 12.7889 13.25 12.7861 13.25 12.7832C13.25 12.7804 13.25 12.7776 13.25 12.7747C13.25 12.7719 13.25 12.7691 13.25 12.7663C13.25 12.7635 13.25 12.7607 13.25 12.758C13.25 12.7552 13.25 12.7524 13.25 12.7497C13.25 12.7469 13.25 12.7442 13.25 12.7414C13.25 12.7387 13.25 12.736 13.25 12.7332C13.25 12.7305 13.25 12.7278 13.25 12.7251C13.25 12.7224 13.25 12.7198 13.25 12.7171C13.25 12.7144 13.25 12.7117 13.25 12.7091C13.25 12.7064 13.25 12.7038 13.25 12.7011C13.25 12.6985 13.25 12.6959 13.25 12.6933C13.25 12.6906 13.25 12.688 13.25 12.6854C13.25 12.6828 13.25 12.6803 13.25 12.6777C13.25 12.6751 13.25 12.6725 13.25 12.67C13.25 12.6674 13.25 12.6649 13.25 12.6623C13.25 12.6598 13.25 12.6573 13.25 12.6548C13.25 12.6522 13.25 12.6497 13.25 12.6472C13.25 12.6447 13.25 12.6422 13.25 12.6398C13.25 12.6373 13.25 12.6348 13.25 12.6324C13.25 12.6299 13.25 12.6274 13.25 12.625C13.25 12.6226 13.25 12.6201 13.25 12.6177C13.25 12.6153 13.25 12.6129 13.25 12.6105C13.25 12.6081 13.25 12.6057 13.25 12.6033C13.25 12.6009 13.25 12.5985 13.25 12.5962C13.25 12.5938 13.25 12.5914 13.25 12.5891C13.25 12.5867 13.25 12.5844 13.25 12.5821C13.25 12.5797 13.25 12.5774 13.25 12.5751C13.25 12.5728 13.25 12.5705 13.25 12.5682C13.25 12.5659 13.25 12.5636 13.25 12.5614C13.25 12.5591 13.25 12.5568 13.25 12.5546C13.25 12.5523 13.25 12.5501 13.25 12.5478C13.25 12.5456 13.25 12.5434 13.25 12.5412C13.25 12.5389 13.25 12.5367 13.25 12.5345C13.25 12.5323 13.25 12.5301 13.25 12.528C13.25 12.5258 13.25 12.5236 13.25 12.5214C13.25 12.5193 13.25 12.5171 13.25 12.515C13.25 12.5128 13.25 12.5107 13.25 12.5086C13.25 12.5064 13.25 12.5043 13.25 12.5022C13.25 12.5001 13.25 12.498 13.25 12.4959C13.25 12.4938 13.25 12.4917 13.25 12.4897C13.25 12.4876 13.25 12.4855 13.25 12.4835C13.25 12.4814 13.25 12.4794 13.25 12.4773C13.25 12.4753 13.25 12.4732 13.25 12.4712C13.25 12.4692 13.25 12.4672 13.25 12.4652C13.25 12.4632 13.25 12.4612 13.25 12.4592C13.25 12.4572 13.25 12.4552 13.25 12.4533C13.25 12.4513 13.25 12.4493 13.25 12.4474C13.25 12.4454 13.25 12.4435 13.25 12.4415C13.25 12.4396 13.25 12.4377 13.25 12.4358C13.25 12.4338 13.25 12.4319 13.25 12.43C13.25 12.4281 13.25 12.4262 13.25 12.4243C13.25 12.4224 13.25 12.4206 13.25 12.4187C13.25 12.4168 13.25 12.415 13.25 12.4131C13.25 12.4113 13.25 12.4094 13.25 12.4076C13.25 12.4057 13.25 12.4039 13.25 12.4021C13.25 12.4003 13.25 12.3985 13.25 12.3967C13.25 12.3949 13.25 12.3931 13.25 12.3913C13.25 12.3895 13.25 12.3877 13.25 12.3859C13.25 12.3842 13.25 12.3824 13.25 12.3807C13.25 12.3789 13.25 12.3772 13.25 12.3754C13.25 12.3737 13.25 12.372 13.25 12.3702C13.25 12.3685 13.25 12.3668 13.25 12.3651C13.25 12.3634 13.25 12.3617 13.25 12.36C13.25 12.3583 13.25 12.3566 13.25 12.355C13.25 12.3533 13.25 12.3516 13.25 12.35C13.25 12.3483 13.25 12.3466 13.25 12.345C13.25 12.3434 13.25 12.3417 13.25 12.3401C13.25 12.3385 13.25 12.3368 13.25 12.3352C13.25 12.3336 13.25 12.332 13.25 12.3304C13.25 12.3288 13.25 12.3272 13.25 12.3257C13.25 12.3241 13.25 12.3225 13.25 12.3209C13.25 12.3194 13.25 12.3178 13.25 12.3163C13.25 12.3147 13.25 12.3132 13.25 12.3116C13.25 12.3101 13.25 12.3086 13.25 12.3071C13.25 12.3055 13.25 12.304 13.25 12.3025C13.25 12.301 13.25 12.2995 13.25 12.298C13.25 12.2965 13.25 12.2951 13.25 12.2936C13.25 12.2921 13.25 12.2906 13.25 12.2892C13.25 12.2877 13.25 12.2863 13.25 12.2848C13.25 12.2834 13.25 12.2819 13.25 12.2805C13.25 12.2791 13.25 12.2776 13.25 12.2762C13.25 12.2748 13.25 12.2734 13.25 12.272C13.25 12.2706 13.25 12.2692 13.25 12.2678C13.25 12.2664 13.25 12.265 13.25 12.2637C13.25 12.2623 13.25 12.2609 13.25 12.2596C13.25 12.2582 13.25 12.2569 13.25 12.2555C13.25 12.2542 13.25 12.2528 13.25 12.2515C13.25 12.2502 13.25 12.2488 13.25 12.2475C13.25 12.2462 13.25 12.2449 13.25 12.2436C13.25 12.2423 13.25 12.241 13.25 12.2397C13.25 12.2384 13.25 12.2371 13.25 12.2359C13.25 12.2346 13.25 12.2333 13.25 12.2321C13.25 12.2308 13.25 12.2296 13.25 12.2283C13.25 12.2271 13.25 12.2258 13.25 12.2246C13.25 12.2233 13.25 12.2221 13.25 12.2209C13.25 12.2197 13.25 12.2185 13.25 12.2173C13.25 12.2161 13.25 12.2149 13.25 12.2137C13.25 12.2125 13.25 12.2113 13.25 12.2101C13.25 12.2089 13.25 12.2077 13.25 12.2066C13.25 12.2054 13.25 12.2042 13.25 12.2031C13.25 12.2019 13.25 12.2008 13.25 12.1997C13.25 12.1985 13.25 12.1974 13.25 12.1962C13.25 12.1951 13.25 12.194 13.25 12.1929C13.25 12.1918 13.25 12.1907 13.25 12.1896C13.25 12.1885 13.25 12.1874 13.25 12.1863C13.25 12.1852 13.25 12.1841 13.25 12.183C13.25 12.1819 13.25 12.1809 13.25 12.1798C13.25 12.1787 13.25 12.1777 13.25 12.1766C13.25 12.1756 13.25 12.1745 13.25 12.1735C13.25 12.1725 13.25 12.1714 13.25 12.1704C13.25 12.1694 13.25 12.1684 13.25 12.1673C13.25 12.1663 13.25 12.1653 13.25 12.1643C13.25 12.1633 13.25 12.1623 13.25 12.1613C13.25 12.1603 13.25 12.1594 13.25 12.1584C13.25 12.1574 13.25 12.1564 13.25 12.1555C13.25 12.1545 13.25 12.1535 13.25 12.1526C13.25 12.1516 13.25 12.1507 13.25 12.1497C13.25 12.1488 13.25 12.1479 13.25 12.1469C13.25 12.146 13.25 12.1451 13.25 12.1442C13.25 12.1432 13.25 12.1423 13.25 12.1414C13.25 12.1405 13.25 12.1396 13.25 12.1387C13.25 12.1378 13.25 12.1369 13.25 12.1361C13.25 12.1352 13.25 12.1343 13.25 12.1334C13.25 12.1326 13.25 12.1317 13.25 12.1308C13.25 12.13 13.25 12.1291 13.25 12.1283C13.25 12.1274 13.25 12.1266 13.25 12.1257C13.25 12.1249 13.25 12.1241 13.25 12.1232C13.25 12.1224 13.25 12.1216 13.25 12.1208C13.25 12.12 13.25 12.1191 13.25 12.1183C13.25 12.1175 13.25 12.1167 13.25 12.1159C13.25 12.1151 13.25 12.1144 13.25 12.1136C13.25 12.1128 13.25 12.112 13.25 12.1112C13.25 12.1105 13.25 12.1097 13.25 12.1089C13.25 12.1082 13.25 12.1074 13.25 12.1067C13.25 12.1059 13.25 12.1052 13.25 12.1044C13.25 12.1037 13.25 12.103 13.25 12.1022C13.25 12.1015 13.25 12.1008 13.25 12.1C13.25 12.0993 13.25 12.0986 13.25 12.0979C13.25 12.0972 13.25 12.0965 13.25 12.0958C13.25 12.0951 13.25 12.0944 13.25 12.0937C13.25 12.093 13.25 12.0923 13.25 12.0917C13.25 12.091 13.25 12.0903 13.25 12.0896C13.25 12.089 13.25 12.0883 13.25 12.0876C13.25 12.087 13.25 12.0863 13.25 12.0857C13.25 12.085 13.25 12.0844 13.25 12.0837C13.25 12.0831 13.25 12.0825 13.25 12.0818C13.25 12.0812 13.25 12.0806 13.25 12.08C13.25 12.0794 13.25 12.0787 13.25 12.0781C13.25 12.0775 13.25 12.0769 13.25 12.0763C13.25 12.0757 13.25 12.0751 13.25 12.0745C13.25 12.0739 13.25 12.0733 13.25 12.0728C13.25 12.0722 13.25 12.0716 13.25 12.071C13.25 12.0705 13.25 12.0699 13.25 12.0693C13.25 12.0688 13.25 12.0682 13.25 12.0676C13.25 12.0671 13.25 12.0665 13.25 12.066C13.25 12.0655 13.25 12.0649 13.25 12.0644C13.25 12.0638 13.25 12.0633 13.25 12.0628C13.25 12.0622 13.25 12.0617 13.25 12.0612C13.25 12.0607 13.25 12.0602 13.25 12.0597C13.25 12.0592 13.25 12.0586 13.25 12.0581C13.25 12.0576 13.25 12.0571 13.25 12.0567C13.25 12.0562 13.25 12.0557 13.25 12.0552C13.25 12.0547 13.25 12.0542 13.25 12.0538C13.25 12.0533 13.25 12.0528 13.25 12.0523C13.25 12.0519 13.25 12.0514 13.25 12.0509C13.25 12.0505 13.25 12.05 13.25 12.0496C13.25 12.0491 13.25 12.0487 13.25 12.0482C13.25 12.0478 13.25 12.0474 13.25 12.0469C13.25 12.0465 13.25 12.0461 13.25 12.0456C13.25 12.0452 13.25 12.0448 13.25 12.0444C13.25 12.044 13.25 12.0435 13.25 12.0431C13.25 12.0427 13.25 12.0423 13.25 12.0419C13.25 12.0415 13.25 12.0411 13.25 12.0407C13.25 12.0403 13.25 12.0399 13.25 12.0395C13.25 12.0391 13.25 12.0388 13.25 12.0384C13.25 12.038 13.25 12.0376 13.25 12.0373C13.25 12.0369 13.25 12.0365 13.25 12.0361C13.25 12.0358 13.25 12.0354 13.25 12.0351C13.25 12.0347 13.25 12.0344 13.25 12.034C13.25 12.0336 13.25 12.0333 13.25 12.033C13.25 12.0326 13.25 12.0323 13.25 12.0319C13.25 12.0316 13.25 12.0313 13.25 12.0309C13.25 12.0306 13.25 12.0303 13.25 12.03C13.25 12.0296 13.25 12.0293 13.25 12.029C13.25 12.0287 13.25 12.0284 13.25 12.0281C13.25 12.0278 13.25 12.0275 13.25 12.0272C13.25 12.0269 13.25 12.0266 13.25 12.0263C13.25 12.026 13.25 12.0257 13.25 12.0254C13.25 12.0251 13.25 12.0248 13.25 12.0245C13.25 12.0242 13.25 12.024 13.25 12.0237C13.25 12.0234 13.25 12.0231 13.25 12.0229C13.25 12.0226 13.25 12.0223 13.25 12.0221C13.25 12.0218 13.25 12.0216 13.25 12.0213C13.25 12.021 13.25 12.0208 13.25 12.0205C13.25 12.0203 13.25 12.02 13.25 12.0198C13.25 12.0196 13.25 12.0193 13.25 12.0191C13.25 12.0188 13.25 12.0186 13.25 12.0184C13.25 12.0181 13.25 12.0179 13.25 12.0177C13.25 12.0175 13.25 12.0172 13.25 12.017C13.25 12.0168 13.25 12.0166 13.25 12.0164C13.25 12.0161 13.25 12.0159 13.25 12.0157C13.25 12.0155 13.25 12.0153 13.25 12.0151C13.25 12.0149 13.25 12.0147 13.25 12.0145C13.25 12.0143 13.25 12.0141 13.25 12.0139C13.25 12.0137 13.25 12.0135 13.25 12.0133C13.25 12.0131 13.25 12.013 13.25 12.0128C13.25 12.0126 13.25 12.0124 13.25 12.0122C13.25 12.0121 13.25 12.0119 13.25 12.0117C13.25 12.0115 13.25 12.0114 13.25 12.0112C13.25 12.011 13.25 12.0109 13.25 12.0107C13.25 12.0105 13.25 12.0104 13.25 12.0102C13.25 12.0101 13.25 12.0099 13.25 12.0098C13.25 12.0096 13.25 12.0095 13.25 12.0093C13.25 12.0092 13.25 12.009 13.25 12.0089C13.25 12.0087 13.25 12.0086 13.25 12.0085C13.25 12.0083 13.25 12.0082 13.25 12.008C13.25 12.0079 13.25 12.0078 13.25 12.0077C13.25 12.0075 13.25 12.0074 13.25 12.0073C13.25 12.0071 13.25 12.007 13.25 12.0069C13.25 12.0068 13.25 12.0067 13.25 12.0065C13.25 12.0064 13.25 12.0063 13.25 12.0062C13.25 12.0061 13.25 12.006 13.25 12.0059C13.25 12.0058 13.25 12.0057 13.25 12.0055C13.25 12.0054 13.25 12.0053 13.25 12.0052C13.25 12.0051 13.25 12.005 13.25 12.0049C13.25 12.0048 13.25 12.0047 13.25 12.0047C13.25 12.0046 13.25 12.0045 13.25 12.0044C13.25 12.0043 13.25 12.0042 13.25 12.0041C13.25 12.004 13.25 12.004 13.25 12.0039C13.25 12.0038 13.25 12.0037 13.25 12.0036C13.25 12.0035 13.25 12.0035 13.25 12.0034C13.25 12.0033 13.25 12.0032 13.25 12.0032C13.25 12.0031 13.25 12.003 13.25 12.003C13.25 12.0029 13.25 12.0028 13.25 12.0028C13.25 12.0027 13.25 12.0026 13.25 12.0026C13.25 12.0025 13.25 12.0024 13.25 12.0024C13.25 12.0023 13.25 12.0023 13.25 12.0022C13.25 12.0022 13.25 12.0021 13.25 12.002C13.25 12.002 13.25 12.0019 13.25 12.0019C13.25 12.0018 13.25 12.0018 13.25 12.0017C13.25 12.0017 13.25 12.0016 13.25 12.0016C13.25 12.0016 13.25 12.0015 13.25 12.0015C13.25 12.0014 13.25 12.0014 13.25 12.0013C13.25 12.0013 13.25 12.0013 13.25 12.0012C13.25 12.0012 13.25 12.0011 13.25 12.0011C13.25 12.0011 13.25 12.001 13.25 12.001C13.25 12.001 13.25 12.0009 13.25 12.0009C13.25 12.0009 13.25 12.0008 13.25 12.0008C13.25 12.0008 13.25 12.0008 13.25 12.0007C13.25 12.0007 13.25 12.0007 13.25 12.0007C13.25 12.0006 13.25 12.0006 13.25 12.0006C13.25 12.0006 13.25 12.0005 13.25 12.0005C13.25 12.0005 13.25 12.0005 13.25 12.0005C13.25 12.0004 13.25 12.0004 13.25 12.0004C13.25 12.0004 13.25 12.0004 13.25 12.0003C13.25 12.0003 13.25 12.0003 13.25 12.0003C13.25 12.0003 13.25 12.0003 13.25 12.0003C13.25 12.0002 13.25 12.0002 13.25 12.0002C13.25 12.0002 13.25 12.0002 13.25 12.0002C13.25 12.0002 13.25 12.0002 13.25 12.0002C13.25 12.0001 13.25 12.0001 13.25 12.0001C13.25 12.0001 13.25 12.0001 13.25 12.0001C13.25 12.0001 13.25 12.0001 13.25 12.0001C13.25 12.0001 13.25 12.0001 13.25 12.0001C13.25 12.0001 13.25 12.0001 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12C13.25 12 13.25 12 13.25 12H12.5ZM13.25 12V7H11.75V12H13.25Z" fill="#ffffff"></path> </g></svg>
                </button>
                <h1 style="margin-bottom: 1rem;">Evaluation Manage</h1>
                <div class="wards" style="overflow:auto;">
                    
                </div>
                
            </div>
            
        </div>
    `;
    popup.innerHTML = inner;
    graph.wards.forEach(ward=>{
        console.log(ward);
        const box = document.createElement("div");
        box.classList.add("ward");
        box.innerHTML = `
                            ${ward.Name}
                        `;
        box.style.backgroundColor = ward.color;
        box.style.color = ward.fontColor;
        box.addEventListener("click",e=>{
            let new_ward = ward;
            const popup = document.createElement("div");
            popup.classList.add("popup");
            let inner =  `
            <div class="popupback">
                <div class="content" >
                    <h1 id="box-name" style="align-items: center;font-size: 2rem;margin-bottom: 1rem;">
                        Add Evaluation form
                    </h1>
                    <div style="height:9rem;display:flex;justify-content:center;align-items:center;">
                        <div class="ward" style="color:${ward.color};">
                            ${ward.Name}
                        </div>
                    </div>
                    <div class="outter" style="margin-top: 1rem;">
                        <div class="design-box2" >
                            <div class="head">Name</div>
                            <div class="value" style="padding:0;">
                                <input  class="inputbox" id="name" placeholder="Name" value="${ward.Name}">
                                <div class="toggle-error"></div>
                                <span class="toggle-error2">!</span>
                            </div>
                        </div>
                    </div>
                    <div class="form-choice">
                        <label class="choice">
                            <input type="radio" style="display: none;" value="#fff" id="0" ${ward.fontColor=="#fff"? "checked":""}>
                            <div class="radio-button"></div>white
                        </label>
                        <label class="choice">
                            <input type="radio" style="display: none;" value="#000" id="1" ${ward.fontColor=="#000"? "checked":""}>
                            <div class="radio-button"></div>black
                        </label>
                    </div>
                    <div class="outter" style="margin-top: 1rem;">
                        <div class="design-box2" >
                            <div class="head">color</div>
                            <div style="display: grid;grid-template-columns: 1fr 10fr;gap: 1rem;justify-content: center;align-items: center;">
                                <div style="display: flex;"><input type="color" value="${ward.color}"></div>
                                <div class="value" style="padding:0;">
                                    <input  class="inputbox" id = "color"placeholder="Color" value="${ward.color}">
                                    <div class="toggle-error"></div>
                                    <span class="toggle-error2">!</span>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                    <div class="outter" style="margin: 1rem 0;">
                        <div class="design-box2" >
                            <div class="head">Testing</div>
                            <button class="button1" id="createtesting" style="background-color: #007bff;">Create Testing</button>
                        </div>
                    </div>
                    <div class="outter" style="margin-top: 1rem;">
                        <div class="design-box2" >
                            <div class="head">pass</div>
                            <div class="value" style="padding:0;">
                                <input type="number" class="inputbox" id="pass" placeholder="% of pass" value="${ward.pass}">
                                <div class="toggle-error"></div>
                                <span class="toggle-error2">!</span>
                            </div>
                        </div>
                    </div>
                    <button class="button1" id="create">Create Evaluation form</button>
                </div>
                </div>
            </div>
            `;
            
            popup.addEventListener("click",e=>{
                if(e.target.classList[0]=="popupback"){
                    popup.remove();
                }
            });
            popup.innerHTML = inner;
            
            document.querySelector("body").append(popup);
            popup.querySelector("#pass").addEventListener("input",passinput=>{
                new_ward.pass=parseInt(passinput.target.value);
            });

            [...popup.querySelectorAll("input[type='radio']")].forEach(em=>{
                em.addEventListener("input",e=>{
                    [...popup.querySelectorAll("input[type='radio']")].forEach(em=>{
                        em.checked = 0;
                    });
                    em.checked =1;
                    new_ward.fontColor=em.value;
                    popup.querySelector(".ward").style.color = new_ward.fontColor;
                    
                })
            });
            popup.querySelector("input[type='radio']").click();

            new_ward.color = popup.querySelector('input[type="color"]').value;
            popup.querySelector(".ward").style.backgroundColor = new_ward.color;

            popup.querySelector("#color").value = new_ward.color;
            document.querySelector("#name").addEventListener("input",e=>{
                new_ward.Name = e.target.value;
                popup.querySelector(".ward").innerHTML = new_ward.Name;
            });
            popup.querySelector('input[type="color"]').addEventListener("input",e=>{
                new_ward.color = popup.querySelector('input[type="color"]').value;
                popup.querySelector(".ward").style.backgroundColor = new_ward.color;
                popup.querySelector("#color").value = new_ward.color;
                popup.querySelector(".ward").style.backgroundColor = new_ward.color;
                
            });
            popup.querySelector('#color').addEventListener("change",e=>{
                let a = document.querySelector("#color").value;
                
                if(a.length<4){
                    popup.querySelector('#color').value = new_ward.color;
                    return;
                }
                if(a[0]!="#"){

                    popup.querySelector('#color').value = new_ward.color;
                    return;
                }
                popup.querySelector('input[type="color"]').value =popup.querySelector('#color').value;
                new_ward.color = popup.querySelector('input[type="color"]').value;
                popup.querySelector(".ward").style.backgroundColor = new_ward.color;

                
            });
            const new_test = ward.test;
            let index=0;
            const popup1 = document.createElement("div");
            popup1.classList.add("popup");
            const createEvo = async e=>{
                popup1.innerHTML="";
                
                let inner =  `
                <div class="popupback">
                    <div class="content" >
                        <div id="#testingedit" style="width:60vw;height:90vh;overflow:auto;">
                            <div class="cont" style="width:80%;margin:0 auto;">
                                <h1 class="test-name">${new_ward.Name}</h1>
                                <div class="outter" style="margin-top: 1rem;">
                                    <div class="design-box2">
                                        <div class="head">Name</div>
                                        <div class="value" id="name"></div>
                                    </div>
                                </div>

                                <div class="outter">
                                    <div class="design-box2">
                                        <div class="head">ID</div>
                                        <div class="value" id="id"></div>
                                    </div>
                                </div>

                                <div class="outter">
                                    <div class="design-box2">
                                        <div class="head">Pos</div>
                                        <div class="value" id="pos">....</div>
                                    </div>
                                </div>

                                <div class="form" style="display:flex;flex-direction:column;gap:2rem;">
                                    
                                    <div class="outter" style="margin-top: 1rem;">
                                        <textarea class="inputbox textarea" rows="5" placeholder="Part name ex. Part-1:Preparing Blood or Blood Components..." id="Part-name"></textarea>
                                    </div>

                                    <div style="order:2;">
                                        <button class="button1" id="add">add</button>
                                    </div>
                                    
                                    <div style="order:2;">
                                        <div style="display: grid;grid-template-columns: 1fr 1fr;gap: 1rem;">
                                            <div class="outter">
                                                <button class="button2" id="back">Back</button>
                                            </div>
                                            <div class="outter">
                                                <button class="button1" id="next">Next</button>
                                            </div>

                                        </div>
                                    </div>
                                    
                                </div>
                                
                                


                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                `;
                popup1.innerHTML = inner;
                popup1.querySelector("#Part-name").value=new_test[index]["test-name"];
                popup1.querySelector("#Part-name").addEventListener("input",e=>{
                    
                    new_test[index]["test-name"]=e.target.value;

                });
                let i =0;
                new_test[index].exam.forEach(test=>{
                    const box = createtest(test["exam-name"],popup1);
                    box.addEventListener("input",e=>{
                        new_test[index].exam[i]["exam-name"]=e.target.value;
                        console.log(new_test);
                    });
                    box.parentNode.parentNode.querySelector("#del").addEventListener("click",e=>{
                        new_test[index].exam.splice(new_test[index].exam.indexOf(new_test[index].exam[i]), 1);
                        console.log(new_test);

                        createEvo(e);
                    });
                    i++;
                });
                popup1.querySelector("#back").addEventListener("click",e=>{
                    if(index==0){
                        popup1.querySelector(".popupback").click();
                    }else{
                        if(new_test[index].exam.length==0){
                            console.log("Yes");
                            new_test.pop();
                            console.log(new_test);
                        }
                        index--;
                        createEvo(e);
                    }
                });
                popup1.querySelector("#next").addEventListener("click",e=>{
                    if(index==new_test.length-1){
                        if(new_test[index].exam.length==0){
                            new_test.pop();
                            index--;
                        }
                        new_test.push({exam:[],"test-name":""});
                        index++;
                        createEvo(e);
                    }else{
                        index++;
                        createEvo(e);
                    }
                    console.log(index);
                    
                });
                
                popup1.querySelector("#add").addEventListener("click",e=>{
                    new_test[index].exam.push({'exam-name': ""});
                    let i = new_test[index].exam.length-1;
                    const box = createtest("",popup1);
                    box.addEventListener("input",e=>{
                        new_test[index].exam[i]["exam-name"]=e.target.value;
                        console.log(new_test);
                    });
                    box.parentNode.parentNode.querySelector("#del").addEventListener("click",e=>{
                        console.log(i);
                        new_test[index].exam.splice(i, 1);
                        console.log(new_test);

                        createEvo(e);
                    });
                });
                popup1.addEventListener("click",e=>{
                    if(e.target.classList[0]=="popupback"){
                        popup1.remove();
                    }
                });
                document.querySelector("body").append(popup1);
            };

            popup.querySelector("#create").addEventListener("click",async e=>{

                console.log(2323);
                document.querySelector(".loading-container").style.display = "flex";
                new_ward["test"]=new_test;
                const res = await fetch("/admin/setward",{method:'POST'
                    ,headers:{'Content-Type': 'application/json'}
                    ,credentials: 'include'
                    ,body:JSON.stringify({
                        ward:new_ward
                    })
                    }
                );
                const data =await res.text();
                popup.remove();
                await re();
                
                document.querySelector(".loading-container").style.display = "";

                

                
            });
            popup.querySelector("#createtesting").addEventListener("click",createEvo);
            });
            popup.querySelector(".wards").append(box);
    });
    popup.addEventListener("click",e=>{
        if(e.target.classList[0]=="popupback"){
            popup.remove();
        }
    });
    document.querySelector("body").append(popup);
    console.log(popup.querySelector("#add"));

    popup.querySelector("#add").addEventListener("click",e=>{
        let new_ward = {};
        const popup = document.createElement("div");
        popup.classList.add("popup");
        let inner =  `
        <div class="popupback">
            <div class="content" >
                <h1 id="box-name" style="align-items: center;font-size: 2rem;margin-bottom: 1rem;">
                    Add Evaluation form
                </h1>
                <div style="height:9rem;display:flex;justify-content:center;align-items:center;">
                    <div class="ward">

                    </div>
                </div>
                <div class="outter" style="margin-top: 1rem;">
                    <div class="design-box2" >
                        <div class="head">Name</div>
                        <div class="value" style="padding:0;">
                            <input  class="inputbox" id="name" placeholder="Name">
                            <div class="toggle-error"></div>
                            <span class="toggle-error2">!</span>
                        </div>
                    </div>
                </div>
                <div class="form-choice">
                    <label class="choice">
                        <input type="radio" style="display: none;" value="#fff" id="0">
                        <div class="radio-button"></div>white
                    </label>
                    <label class="choice">
                        <input type="radio" style="display: none;" value="#000" id="1">
                        <div class="radio-button"></div>black
                    </label>
                </div>
                <div class="outter" style="margin-top: 1rem;">
                    <div class="design-box2" >
                        <div class="head">color</div>
                        <div style="display: grid;grid-template-columns: 1fr 10fr;gap: 1rem;justify-content: center;align-items: center;">
                            <div style="display: flex;"><input type="color"></div>
                            <div class="value" style="padding:0;">
                                <input  class="inputbox" id = "color"placeholder="Color">
                                <div class="toggle-error"></div>
                                <span class="toggle-error2">!</span>
                            </div>
                        </div>
                        
                    </div>
                </div>
                <div class="outter" style="margin: 1rem 0;">
                    <div class="design-box2" >
                        <div class="head">Testing</div>
                        <button class="button1" id="createtesting" style="background-color: #007bff;">Create Testing</button>
                    </div>
                </div>
                <div class="outter" style="margin-top: 1rem;">
                        <div class="design-box2" >
                            <div class="head">pass</div>
                            <div class="value" style="padding:0;">
                                <input type="number"  class="inputbox" id="pass" placeholder="% of pass" value="">
                                <div class="toggle-error"></div>
                                <span class="toggle-error2">!</span>
                            </div>
                        </div>
                    </div>
                <button class="button1" id="create">Create Evaluation form</button>
            </div>
            </div>
        </div>
        `;
        popup.addEventListener("click",e=>{
            if(e.target.classList[0]=="popupback"){
                popup.remove();
            }
        });
        popup.innerHTML = inner;
        document.querySelector("body").append(popup);

        new_ward.pass=0;
        popup.querySelector("#pass").addEventListener("input",passinput=>{
            new_ward.pass=parseInt(passinput.target.value);
        });

        [...popup.querySelectorAll("input[type='radio']")].forEach(em=>{
            em.addEventListener("input",e=>{
                [...popup.querySelectorAll("input[type='radio']")].forEach(em=>{
                    em.checked = 0;
                });
                em.checked =1;
                new_ward.fontColor=em.value;
                popup.querySelector(".ward").style.color = new_ward.fontColor;
                
            })
        });
        popup.querySelector("input[type='radio']").click();

        new_ward.color = popup.querySelector('input[type="color"]').value;
        popup.querySelector(".ward").style.backgroundColor = new_ward.color;

        popup.querySelector("#color").value = new_ward.color;
        document.querySelector("#name").addEventListener("input",e=>{
            new_ward.Name = e.target.value;
            popup.querySelector(".ward").innerHTML = new_ward.Name;
        });
        popup.querySelector('input[type="color"]').addEventListener("input",e=>{
            new_ward.color = popup.querySelector('input[type="color"]').value;
            popup.querySelector(".ward").style.backgroundColor = new_ward.color;
            popup.querySelector("#color").value = new_ward.color;
            popup.querySelector(".ward").style.backgroundColor = new_ward.color;
            
        });
        popup.querySelector('#color').addEventListener("change",e=>{
            let a = document.querySelector("#color").value;
            
            if(a.length<4){
                popup.querySelector('#color').value = new_ward.color;
                return;
            }
            if(a[0]!="#"){

                popup.querySelector('#color').value = new_ward.color;
                return;
            }
            popup.querySelector('input[type="color"]').value =popup.querySelector('#color').value;
            new_ward.color = popup.querySelector('input[type="color"]').value;
            popup.querySelector(".ward").style.backgroundColor = new_ward.color;

            
        });
        const new_test = [{exam:[],"test-name":""}];
        let index=0;
        const popup1 = document.createElement("div");
        popup1.classList.add("popup");
        const createEvo = async e=>{
            popup1.innerHTML="";
            
            let inner =  `
            <div class="popupback">
                <div class="content" >
                    <div id="#testingedit" style="width:60vw;height:90vh;overflow:auto;">
                        <div class="cont" style="width:80%;margin:0 auto;">
                            <h1 class="test-name">${new_ward.Name}</h1>
                            <div class="outter" style="margin-top: 1rem;">
                                <div class="design-box2">
                                    <div class="head">Name</div>
                                    <div class="value" id="name"></div>
                                </div>
                            </div>

                            <div class="outter">
                                <div class="design-box2">
                                    <div class="head">ID</div>
                                    <div class="value" id="id"></div>
                                </div>
                            </div>

                            <div class="outter">
                                <div class="design-box2">
                                    <div class="head">Pos</div>
                                    <div class="value" id="pos">....</div>
                                </div>
                            </div>

                            <div class="form" style="display:flex;flex-direction:column;gap:2rem;">
                                
                                <div class="outter" style="margin-top: 1rem;">
                                    <textarea class="inputbox textarea" rows="5" placeholder="Part name ex. Part-1:Preparing Blood or Blood Components..." id="Part-name"></textarea>
                                </div>

                                <div style="order:2;">
                                    <button class="button1" id="add">add</button>
                                </div>
                                
                                <div style="order:2;">
                                    <div style="display: grid;grid-template-columns: 1fr 1fr;gap: 1rem;">
                                        <div class="outter">
                                            <button class="button2" id="back">Back</button>
                                        </div>
                                        <div class="outter">
                                            <button class="button1" id="next">Next</button>
                                        </div>

                                    </div>
                                </div>
                                
                            </div>
                            
                            


                        </div>
                    </div>
                </div>
                </div>
            </div>
            `;
            popup1.innerHTML = inner;
            popup1.querySelector("#Part-name").value=new_test[index]["test-name"];
            popup1.querySelector("#Part-name").addEventListener("input",e=>{
                
                new_test[index]["test-name"]=e.target.value;

            });
            let i =0;
            new_test[index].exam.forEach(test=>{
                const box = createtest(test["exam-name"],popup1);
                box.addEventListener("input",e=>{
                    new_test[index].exam[i]["exam-name"]=e.target.value;
                    console.log(new_test);
                });
                box.parentNode.parentNode.querySelector("#del").addEventListener("click",e=>{
                    new_test[index].exam.splice(new_test[index].exam.indexOf(new_test[index].exam[i]), 1);
                    console.log(new_test);

                    createEvo(e);
                });
                i++;
            });
            popup1.querySelector("#back").addEventListener("click",e=>{
                if(index==0){
                    popup1.querySelector(".popupback").click();
                }else{
                    if(new_test[index].exam.length==0){
                        console.log("Yes");
                        new_test.pop();
                        console.log(new_test);
                    }
                    index--;
                    createEvo(e);
                }
            });
            popup1.querySelector("#next").addEventListener("click",e=>{
                if(index==new_test.length-1){
                    if(new_test[index].exam.length==0){
                        new_test.pop();
                        index--;
                    }
                    new_test.push({exam:[],"test-name":""});
                    index++;
                    createEvo(e);
                }else{
                    index++;
                    createEvo(e);
                }
                console.log(index);
                
            });
            
            popup1.querySelector("#add").addEventListener("click",e=>{
                new_test[index].exam.push({'exam-name': ""});
                let i = new_test[index].exam.length-1;
                const box = createtest("",popup1);
                box.addEventListener("input",e=>{
                    new_test[index].exam[i]["exam-name"]=e.target.value;
                    console.log(new_test);
                });
                box.parentNode.parentNode.querySelector("#del").addEventListener("click",e=>{
                    console.log(i);
                    new_test[index].exam.splice(i, 1);
                    console.log(new_test);

                    createEvo(e);
                });
            });
            popup1.addEventListener("click",e=>{
                if(e.target.classList[0]=="popupback"){
                    popup1.remove();
                }
            });
            document.querySelector("body").append(popup1);
        };

        popup.querySelector("#create").addEventListener("click",async e=>{

            document.querySelector(".loading-container").style.display = "flex";
            new_ward["test"]=new_test;
            const res = await fetch("/admin/createward",{method:'POST'
                ,headers:{'Content-Type': 'application/json'}
                ,credentials: 'include'
                ,body:JSON.stringify({
                    ward:new_ward
                })
                }
            );
            const data =await res.text();
            popup.remove();
            await re();
            
            document.querySelector(".loading-container").style.display = "";

            
        });
        popup.querySelector("#createtesting").addEventListener("click",createEvo);

    });


    
}

function creategraph(){
    graph.tree.forEach(element => {
        let ul = document.querySelector(".tree ul ul");
        
        let inner = `
                <div class="nur-box" id="obser" style="width: 8rem;height: 8rem;font-size: 1rem;">
                    <div class="toggle">
                        <svg fill="#5156ec" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000" stroke-width="1.024"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M179.206,366.646c-0.049-0.014-0.098-0.027-0.147-0.04l-29.81-7.742c-2.527-0.744-4.523-2.052-4.954-2.736l-0.02-16.215 c0.025-0.03,0.051-0.057,0.076-0.086c10.221-12.216,15.85-28.045,15.85-44.57v-12.076c10.197-33.219,3.011-62.02-0.677-70.403 c-0.013-0.029-0.029-0.054-0.042-0.083c-0.07-0.154-0.147-0.303-0.226-0.451c-0.048-0.09-0.094-0.182-0.145-0.27 c-0.075-0.128-0.156-0.251-0.238-0.375c-0.068-0.103-0.133-0.206-0.205-0.305c-0.068-0.094-0.142-0.182-0.214-0.272 c-0.094-0.119-0.188-0.238-0.288-0.35c-0.057-0.064-0.118-0.123-0.177-0.185c-0.122-0.128-0.244-0.255-0.373-0.374 c-0.05-0.046-0.104-0.088-0.155-0.132c-0.143-0.125-0.286-0.248-0.437-0.361c-0.056-0.042-0.115-0.08-0.172-0.12 c-0.15-0.107-0.3-0.213-0.456-0.309c-0.076-0.047-0.155-0.087-0.232-0.131c-0.142-0.081-0.283-0.163-0.43-0.235 c-0.102-0.05-0.207-0.093-0.311-0.139c-0.128-0.056-0.254-0.115-0.385-0.165c-0.12-0.045-0.243-0.083-0.365-0.122 c-0.122-0.04-0.242-0.082-0.365-0.116c-0.123-0.034-0.248-0.058-0.373-0.086c-0.129-0.029-0.258-0.06-0.389-0.083 c-0.112-0.019-0.226-0.031-0.34-0.045c-0.149-0.019-0.298-0.039-0.449-0.05c-0.096-0.007-0.193-0.007-0.29-0.01 c-0.171-0.006-0.343-0.01-0.515-0.005c-0.085,0.003-0.17,0.011-0.255,0.016c-0.183,0.011-0.366,0.026-0.549,0.05 c-0.027,0.004-0.054,0.004-0.081,0.008c-7.708,1.103-17.114-1.15-27.07-3.534c-17.61-4.217-37.474-8.961-54.875,3.584 c-16.826,1.446-28.757,15.586-28.757,34.698c0,13.898,6.449,38.721,7.927,44.229v6.681c0,17.249,5.969,33.193,15.538,45.087 l-0.022,17.32c-0.43,0.684-2.427,1.992-4.954,2.736l-29.809,7.742c-0.049,0.013-0.098,0.026-0.147,0.04 C9.928,371.98,0,390.581,0,406.208v8.64C0,424.306,8.277,432,18.452,432l85.418-0.009c0.062,0.001,0.121,0.009,0.183,0.009 c0.062,0,0.122-0.008,0.184-0.009l85.419-0.009c10.174,0,18.451-7.694,18.451-17.151v-8.64 C208.107,390.563,198.18,371.961,179.206,366.646z M104.087,382.691l-27.743-16.646c2.115-2.677,3.467-5.927,3.467-9.781 l0.004-3.437c7.4,4.362,15.669,6.84,24.326,6.84c8.498,0,16.699-2.2,24.15-6.364l0.004,2.933c0,3.967,1.43,7.293,3.65,10.013 L104.087,382.691z M64.296,291.007c0-7.951,3.365-19.58,5.88-26.936c36.247,0.832,63.597,9.537,74.026,13.397v4.44 c0,0.024,0,0.049,0,0.073v13.275c0,14.104-5.305,27.026-13.579,35.967c-0.019,0.019-0.036,0.038-0.054,0.057 c-7.113,7.66-16.409,12.386-26.427,12.386c-21.227,0-39.846-23.331-39.846-49.928V291.007z M71.992,224 c0.056,0,0.11-0.007,0.166-0.008c0.205-0.004,0.411-0.011,0.616-0.031c0.101-0.01,0.199-0.028,0.299-0.042 c0.16-0.022,0.319-0.042,0.477-0.073c0.117-0.023,0.23-0.055,0.345-0.083c0.138-0.034,0.277-0.065,0.414-0.106 c0.123-0.037,0.241-0.083,0.361-0.125c0.125-0.044,0.251-0.086,0.374-0.137c0.127-0.053,0.25-0.114,0.373-0.173 c0.112-0.053,0.224-0.102,0.334-0.161c0.137-0.073,0.268-0.156,0.399-0.236c0.091-0.056,0.185-0.107,0.274-0.167 c0.161-0.108,0.315-0.226,0.468-0.344c0.053-0.041,0.108-0.075,0.16-0.118c11.771-9.618,27.047-5.96,43.22-2.088 c8.706,2.084,17.645,4.219,26.325,4.251c2.086,7.707,4.137,21.364,1.934,37.632C135.513,257.247,104.961,248,64.607,248 c-0.021,0-0.041,0.003-0.062,0.003c-0.178,0.001-0.355,0.013-0.532,0.027c-0.094,0.007-0.188,0.01-0.281,0.02 c-0.143,0.016-0.284,0.041-0.425,0.065c-0.125,0.021-0.25,0.037-0.373,0.063c-0.093,0.02-0.183,0.047-0.275,0.071 c-0.165,0.041-0.331,0.081-0.492,0.133c-0.044,0.014-0.087,0.033-0.13,0.048c-0.202,0.069-0.402,0.141-0.596,0.224 c-0.021,0.009-0.04,0.02-0.061,0.029c-0.213,0.094-0.422,0.194-0.625,0.306c-0.053,0.029-0.103,0.064-0.156,0.095 c-0.166,0.096-0.331,0.193-0.489,0.3c-0.125,0.085-0.244,0.18-0.364,0.272c-0.079,0.061-0.163,0.117-0.24,0.181 c-0.156,0.128-0.303,0.268-0.449,0.408c-0.037,0.036-0.078,0.069-0.115,0.105c-0.137,0.137-0.264,0.283-0.391,0.431 c-0.042,0.049-0.088,0.094-0.129,0.144c-0.1,0.122-0.191,0.252-0.284,0.38c-0.062,0.086-0.128,0.169-0.187,0.257 c-0.065,0.098-0.123,0.202-0.184,0.303c-0.078,0.129-0.158,0.257-0.229,0.391c-0.041,0.078-0.076,0.159-0.115,0.239 c-0.053,0.108-0.108,0.213-0.156,0.323c-0.553-3.772-0.9-7.24-0.9-9.99C56.369,234.143,60.46,224,71.992,224z M18.451,416 c-1.634,0-2.451-0.932-2.451-1.151v-8.64c0-9.578,5.891-20.925,17.15-24.118l27.105-7.04l35.798,21.479v19.462L18.451,416z M192.107,414.83c0,0.22-0.817,1.151-2.452,1.151l-77.602,0.008v-19.422l36.279-21.412l26.626,6.915 c11.259,3.193,17.149,14.54,17.149,24.118V414.83z"></path> <path d="M488,80H120c-13.234,0-24,10.766-24,24v72.002c0,4.418,3.582,8,8,8s8-3.582,8-8V104c0-4.411,3.589-8,8-8h368 c4.411,0,8,3.589,8,8v256c0,4.411-3.589,8-8,8H224.001c-4.418,0-8,3.582-8,8s3.582,8,8,8H488c13.234,0,24-10.766,24-24V104 C512,90.766,501.234,80,488,80z"></path> <path d="M280,272c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8v56h-32c-4.418,0-8,3.582-8,8s3.582,8,8,8h272c4.418,0,8-3.582,8-8 s-3.582-8-8-8h-16V192c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8v136h-16V144c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8 v184h-16V272z M264,280v16h-32v-16H264z M424,200v48h-32v-48H424z M392,264h32v64h-32V264z M344,152v32h-32v-32H344z M312,200h32 v128h-32V200z M232,328v-16h32v16H232z"></path> </g> </g></svg>
                    </div>
                    <div id="nur-name" style="text-align: center;">${element.Name.length<15?element.Name:element.Name.split(" ")[0]+" "+element.Name.split(" ")[1]}</div>
                </div>
                <ul>

                </ul>
        `;
        if(element.child.length==0){
            inner = `
                <div class="nur-box" id="obser" style="width: 8rem;height: 8rem;font-size: 1rem;">
                    <div class="toggle">
                        <svg fill="#5156ec" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000" stroke-width="1.024"></g><g id="SVGRepo_iconCarrier"> <g> <path d="M179.206,366.646c-0.049-0.014-0.098-0.027-0.147-0.04l-29.81-7.742c-2.527-0.744-4.523-2.052-4.954-2.736l-0.02-16.215 c0.025-0.03,0.051-0.057,0.076-0.086c10.221-12.216,15.85-28.045,15.85-44.57v-12.076c10.197-33.219,3.011-62.02-0.677-70.403 c-0.013-0.029-0.029-0.054-0.042-0.083c-0.07-0.154-0.147-0.303-0.226-0.451c-0.048-0.09-0.094-0.182-0.145-0.27 c-0.075-0.128-0.156-0.251-0.238-0.375c-0.068-0.103-0.133-0.206-0.205-0.305c-0.068-0.094-0.142-0.182-0.214-0.272 c-0.094-0.119-0.188-0.238-0.288-0.35c-0.057-0.064-0.118-0.123-0.177-0.185c-0.122-0.128-0.244-0.255-0.373-0.374 c-0.05-0.046-0.104-0.088-0.155-0.132c-0.143-0.125-0.286-0.248-0.437-0.361c-0.056-0.042-0.115-0.08-0.172-0.12 c-0.15-0.107-0.3-0.213-0.456-0.309c-0.076-0.047-0.155-0.087-0.232-0.131c-0.142-0.081-0.283-0.163-0.43-0.235 c-0.102-0.05-0.207-0.093-0.311-0.139c-0.128-0.056-0.254-0.115-0.385-0.165c-0.12-0.045-0.243-0.083-0.365-0.122 c-0.122-0.04-0.242-0.082-0.365-0.116c-0.123-0.034-0.248-0.058-0.373-0.086c-0.129-0.029-0.258-0.06-0.389-0.083 c-0.112-0.019-0.226-0.031-0.34-0.045c-0.149-0.019-0.298-0.039-0.449-0.05c-0.096-0.007-0.193-0.007-0.29-0.01 c-0.171-0.006-0.343-0.01-0.515-0.005c-0.085,0.003-0.17,0.011-0.255,0.016c-0.183,0.011-0.366,0.026-0.549,0.05 c-0.027,0.004-0.054,0.004-0.081,0.008c-7.708,1.103-17.114-1.15-27.07-3.534c-17.61-4.217-37.474-8.961-54.875,3.584 c-16.826,1.446-28.757,15.586-28.757,34.698c0,13.898,6.449,38.721,7.927,44.229v6.681c0,17.249,5.969,33.193,15.538,45.087 l-0.022,17.32c-0.43,0.684-2.427,1.992-4.954,2.736l-29.809,7.742c-0.049,0.013-0.098,0.026-0.147,0.04 C9.928,371.98,0,390.581,0,406.208v8.64C0,424.306,8.277,432,18.452,432l85.418-0.009c0.062,0.001,0.121,0.009,0.183,0.009 c0.062,0,0.122-0.008,0.184-0.009l85.419-0.009c10.174,0,18.451-7.694,18.451-17.151v-8.64 C208.107,390.563,198.18,371.961,179.206,366.646z M104.087,382.691l-27.743-16.646c2.115-2.677,3.467-5.927,3.467-9.781 l0.004-3.437c7.4,4.362,15.669,6.84,24.326,6.84c8.498,0,16.699-2.2,24.15-6.364l0.004,2.933c0,3.967,1.43,7.293,3.65,10.013 L104.087,382.691z M64.296,291.007c0-7.951,3.365-19.58,5.88-26.936c36.247,0.832,63.597,9.537,74.026,13.397v4.44 c0,0.024,0,0.049,0,0.073v13.275c0,14.104-5.305,27.026-13.579,35.967c-0.019,0.019-0.036,0.038-0.054,0.057 c-7.113,7.66-16.409,12.386-26.427,12.386c-21.227,0-39.846-23.331-39.846-49.928V291.007z M71.992,224 c0.056,0,0.11-0.007,0.166-0.008c0.205-0.004,0.411-0.011,0.616-0.031c0.101-0.01,0.199-0.028,0.299-0.042 c0.16-0.022,0.319-0.042,0.477-0.073c0.117-0.023,0.23-0.055,0.345-0.083c0.138-0.034,0.277-0.065,0.414-0.106 c0.123-0.037,0.241-0.083,0.361-0.125c0.125-0.044,0.251-0.086,0.374-0.137c0.127-0.053,0.25-0.114,0.373-0.173 c0.112-0.053,0.224-0.102,0.334-0.161c0.137-0.073,0.268-0.156,0.399-0.236c0.091-0.056,0.185-0.107,0.274-0.167 c0.161-0.108,0.315-0.226,0.468-0.344c0.053-0.041,0.108-0.075,0.16-0.118c11.771-9.618,27.047-5.96,43.22-2.088 c8.706,2.084,17.645,4.219,26.325,4.251c2.086,7.707,4.137,21.364,1.934,37.632C135.513,257.247,104.961,248,64.607,248 c-0.021,0-0.041,0.003-0.062,0.003c-0.178,0.001-0.355,0.013-0.532,0.027c-0.094,0.007-0.188,0.01-0.281,0.02 c-0.143,0.016-0.284,0.041-0.425,0.065c-0.125,0.021-0.25,0.037-0.373,0.063c-0.093,0.02-0.183,0.047-0.275,0.071 c-0.165,0.041-0.331,0.081-0.492,0.133c-0.044,0.014-0.087,0.033-0.13,0.048c-0.202,0.069-0.402,0.141-0.596,0.224 c-0.021,0.009-0.04,0.02-0.061,0.029c-0.213,0.094-0.422,0.194-0.625,0.306c-0.053,0.029-0.103,0.064-0.156,0.095 c-0.166,0.096-0.331,0.193-0.489,0.3c-0.125,0.085-0.244,0.18-0.364,0.272c-0.079,0.061-0.163,0.117-0.24,0.181 c-0.156,0.128-0.303,0.268-0.449,0.408c-0.037,0.036-0.078,0.069-0.115,0.105c-0.137,0.137-0.264,0.283-0.391,0.431 c-0.042,0.049-0.088,0.094-0.129,0.144c-0.1,0.122-0.191,0.252-0.284,0.38c-0.062,0.086-0.128,0.169-0.187,0.257 c-0.065,0.098-0.123,0.202-0.184,0.303c-0.078,0.129-0.158,0.257-0.229,0.391c-0.041,0.078-0.076,0.159-0.115,0.239 c-0.053,0.108-0.108,0.213-0.156,0.323c-0.553-3.772-0.9-7.24-0.9-9.99C56.369,234.143,60.46,224,71.992,224z M18.451,416 c-1.634,0-2.451-0.932-2.451-1.151v-8.64c0-9.578,5.891-20.925,17.15-24.118l27.105-7.04l35.798,21.479v19.462L18.451,416z M192.107,414.83c0,0.22-0.817,1.151-2.452,1.151l-77.602,0.008v-19.422l36.279-21.412l26.626,6.915 c11.259,3.193,17.149,14.54,17.149,24.118V414.83z"></path> <path d="M488,80H120c-13.234,0-24,10.766-24,24v72.002c0,4.418,3.582,8,8,8s8-3.582,8-8V104c0-4.411,3.589-8,8-8h368 c4.411,0,8,3.589,8,8v256c0,4.411-3.589,8-8,8H224.001c-4.418,0-8,3.582-8,8s3.582,8,8,8H488c13.234,0,24-10.766,24-24V104 C512,90.766,501.234,80,488,80z"></path> <path d="M280,272c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8v56h-32c-4.418,0-8,3.582-8,8s3.582,8,8,8h272c4.418,0,8-3.582,8-8 s-3.582-8-8-8h-16V192c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8v136h-16V144c0-4.418-3.582-8-8-8h-48c-4.418,0-8,3.582-8,8 v184h-16V272z M264,280v16h-32v-16H264z M424,200v48h-32v-48H424z M392,264h32v64h-32V264z M344,152v32h-32v-32H344z M312,200h32 v128h-32V200z M232,328v-16h32v16H232z"></path> </g> </g></svg>
                    </div>
                    <div id="nur-name" style="text-align: center;">${element.Name.length<15?element.Name:element.Name.split(" ")[0]+" "+element.Name.split(" ")[1]}</div>
                </div>
                
        `;
        }
        const li = document.createElement("li");
        li.innerHTML = inner;
        li.querySelector(".nur-box").setAttribute("Oid",element._id);
        ul.append(li);
        ul = li.querySelector("ul");
        let beforeul =ul
        element.child.forEach(ele => {
            ul = beforeul;
            beforeul = ul;
            let inner = `

                    <div class="nur-box" id="user" style="width: 8rem;height: 8rem;font-size: 1rem;">
                        <div class="toggle">
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="10.24"></g><g id="SVGRepo_iconCarrier"> <path style="fill:#ffffff;" d="M343.104,7.215C339.054,2.628,333.231,0,327.111,0H256h-71.111c-6.12,0-11.942,2.628-15.993,7.215 s-5.935,10.692-5.175,16.765l13.238,105.899c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129 c12.223-5.975,25.947-9.338,40.444-9.338c14.497,0,28.221,3.364,40.445,9.337c7.195,3.516,13.855,7.949,19.858,13.129 c7.333,6.327,13.682,13.766,18.739,22.079l13.238-105.899C349.039,17.907,347.155,11.802,343.104,7.215z"></path> <path style="fill:#EFC27B;" d="M335.041,129.877c-5.057-8.314-11.406-15.753-18.739-22.079c-6.003-5.18-12.663-9.614-19.858-13.129 c-12.223-5.973-25.947-9.337-40.444-9.337c-14.497,0-28.221,3.364-40.445,9.337c-7.195,3.516-13.855,7.949-19.858,13.129 c-7.333,6.327-13.682,13.766-18.739,22.079c-8.502,13.979-13.402,30.379-13.402,47.9c0,50.974,41.471,92.444,92.444,92.444 s92.444-41.471,92.444-92.444C348.444,160.256,343.545,143.856,335.041,129.877z"></path> <g> <path style="fill:#ffffff;" d="M433.334,478.044c-0.296-4.188-0.738-8.356-1.326-12.496s-1.32-8.25-2.194-12.326 c-2.187-10.19-5.268-20.163-9.209-29.806c-0.788-1.929-1.611-3.844-2.468-5.746c-1.714-3.803-3.564-7.551-5.55-11.236 c-1.985-3.685-4.106-7.306-6.359-10.859c-3.285-5.18-6.824-10.17-10.598-14.956c-2.517-3.19-5.139-6.29-7.859-9.294 c-8.164-9.011-17.225-17.162-27.042-24.324c-4.908-3.581-10.007-6.915-15.276-9.987c-3.513-2.048-7.101-3.978-10.762-5.787 c-0.006-0.003-0.011-0.007-0.017-0.01c-24.61-12.163-51.079-18.33-78.674-18.33c-27.588,0-54.054,6.164-78.657,18.321 c0,0,0,0-0.001,0c0,0,0,0,0.001,0c-0.004,0.003-0.01,0.004-0.016,0.007c-5.491,2.714-10.823,5.702-15.977,8.947 c-3.436,2.163-6.793,4.442-10.066,6.83c-4.91,3.581-9.63,7.41-14.144,11.47c-10.533,9.473-19.94,20.206-27.996,31.996 c-1.151,1.684-2.274,3.391-3.369,5.117c-18.024,28.415-27.551,61.298-27.551,95.09c0,11.782,9.552,21.333,21.333,21.333h156.447 l0,0h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,486.443,433.628,482.233,433.334,478.044z"></path> <path style="fill:#ffffff;" d="M406.226,395.576c-17.52-27.624-42.258-49.874-71.538-64.348c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.004-0.016,0.007 c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.416-27.55,61.299-27.55,95.091c0,11.782,9.552,21.333,21.333,21.333 h156.447h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,456.875,424.252,423.991,406.226,395.576z M256.003,504.889 c-0.001,0-0.001,0-0.003,0c0.179,0,0.356-0.014,0.533-0.018C256.356,504.875,256.181,504.889,256.003,504.889z"></path> </g> <path style="fill:#fb3c3c;" d="M345.495,343.707c-1.781-5.441-5.675-9.938-10.806-12.48c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494c0.179,0,0.356-0.014,0.533-0.018 c0.319-0.007,0.637-0.011,0.953-0.033c0.006,0,0.011,0,0.017-0.001c7.367-0.519,13.989-4.827,17.428-11.443l1.417-2.726 l11.085-21.333l15.548-29.922l40.694-78.318l0.476-0.916C346.793,355.092,347.278,349.156,345.495,343.707z"></path> <path style="fill:#ffffff;" d="M256,504.889c-7.962,0-15.26-4.433-18.931-11.496l-1.417-2.726l-17.013-32.742l-40.421-77.791 l-9.894-19.039l-0.475-0.916c-2.642-5.087-3.127-11.024-1.344-16.472s5.683-9.95,10.823-12.49c0.004-0.001,0.01-0.004,0.014-0.007 c-0.004,0.003-0.01,0.004-0.016,0.007c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.417-27.55,61.301-27.55,95.093 c0,11.782,9.552,21.333,21.333,21.333h156.447v-7.111C256.001,504.889,256.001,504.889,256,504.889z"></path> <polygon style="fill:#3D6DEB;" points="218.64,457.924 235.652,490.667 224.567,469.333 "></polygon> <g> <path style="fill:#5286FA;" d="M257.486,504.836c-0.316,0.023-0.634,0.026-0.953,0.033 C256.852,504.862,257.171,504.859,257.486,504.836z"></path> <polygon style="fill:#5286FA;" points="287.433,469.333 276.348,490.667 343.673,361.095 302.979,439.411 "></polygon> <path style="fill:#5286FA;" d="M257.503,504.835c7.369-0.519,13.989-4.827,17.428-11.443 C271.492,500.009,264.869,504.317,257.503,504.835z"></path> </g> <path style="fill:#ffffff;" d="M168.896,7.215c-4.05,4.587-5.935,10.692-5.175,16.765l13.238,105.899 c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129c12.223-5.975,25.947-9.338,40.444-9.338V0h-71.111 C178.769,0,172.946,2.628,168.896,7.215z"></path> <path style="fill:#ECB45C;" d="M215.556,94.67c-7.195,3.516-13.855,7.949-19.858,13.129c-7.333,6.327-13.682,13.766-18.739,22.079 c-8.503,13.979-13.403,30.379-13.403,47.9c0,50.974,41.471,92.444,92.444,92.444V85.333 C241.503,85.333,227.779,88.697,215.556,94.67z"></path> <path id="SVGCleanerId_0" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> <g> <path id="SVGCleanerId_0_1_" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> </g> </g></svg>
                        </div>
                        <div id="nur-name" style="text-align: center;">${ele.Name.length<15?ele.Name:ele.Name.split(" ")[0]+" "+ele.Name.split(" ")[1]}</div>
                    </div>
                    <ul>
                    </ul>
            `;
            if(ele.child.length==0){
                inner = `
                    <div class="nur-box" id="user" style="width: 8rem;height: 8rem;font-size: 1rem;">
                        <div class="toggle">
                            <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="10.24"></g><g id="SVGRepo_iconCarrier"> <path style="fill:#ffffff;" d="M343.104,7.215C339.054,2.628,333.231,0,327.111,0H256h-71.111c-6.12,0-11.942,2.628-15.993,7.215 s-5.935,10.692-5.175,16.765l13.238,105.899c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129 c12.223-5.975,25.947-9.338,40.444-9.338c14.497,0,28.221,3.364,40.445,9.337c7.195,3.516,13.855,7.949,19.858,13.129 c7.333,6.327,13.682,13.766,18.739,22.079l13.238-105.899C349.039,17.907,347.155,11.802,343.104,7.215z"></path> <path style="fill:#EFC27B;" d="M335.041,129.877c-5.057-8.314-11.406-15.753-18.739-22.079c-6.003-5.18-12.663-9.614-19.858-13.129 c-12.223-5.973-25.947-9.337-40.444-9.337c-14.497,0-28.221,3.364-40.445,9.337c-7.195,3.516-13.855,7.949-19.858,13.129 c-7.333,6.327-13.682,13.766-18.739,22.079c-8.502,13.979-13.402,30.379-13.402,47.9c0,50.974,41.471,92.444,92.444,92.444 s92.444-41.471,92.444-92.444C348.444,160.256,343.545,143.856,335.041,129.877z"></path> <g> <path style="fill:#ffffff;" d="M433.334,478.044c-0.296-4.188-0.738-8.356-1.326-12.496s-1.32-8.25-2.194-12.326 c-2.187-10.19-5.268-20.163-9.209-29.806c-0.788-1.929-1.611-3.844-2.468-5.746c-1.714-3.803-3.564-7.551-5.55-11.236 c-1.985-3.685-4.106-7.306-6.359-10.859c-3.285-5.18-6.824-10.17-10.598-14.956c-2.517-3.19-5.139-6.29-7.859-9.294 c-8.164-9.011-17.225-17.162-27.042-24.324c-4.908-3.581-10.007-6.915-15.276-9.987c-3.513-2.048-7.101-3.978-10.762-5.787 c-0.006-0.003-0.011-0.007-0.017-0.01c-24.61-12.163-51.079-18.33-78.674-18.33c-27.588,0-54.054,6.164-78.657,18.321 c0,0,0,0-0.001,0c0,0,0,0,0.001,0c-0.004,0.003-0.01,0.004-0.016,0.007c-5.491,2.714-10.823,5.702-15.977,8.947 c-3.436,2.163-6.793,4.442-10.066,6.83c-4.91,3.581-9.63,7.41-14.144,11.47c-10.533,9.473-19.94,20.206-27.996,31.996 c-1.151,1.684-2.274,3.391-3.369,5.117c-18.024,28.415-27.551,61.298-27.551,95.09c0,11.782,9.552,21.333,21.333,21.333h156.447 l0,0h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,486.443,433.628,482.233,433.334,478.044z"></path> <path style="fill:#ffffff;" d="M406.226,395.576c-17.52-27.624-42.258-49.874-71.538-64.348c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.004-0.016,0.007 c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.416-27.55,61.299-27.55,95.091c0,11.782,9.552,21.333,21.333,21.333 h156.447h156.442c11.782,0,21.333-9.552,21.333-21.333C433.778,456.875,424.252,423.991,406.226,395.576z M256.003,504.889 c-0.001,0-0.001,0-0.003,0c0.179,0,0.356-0.014,0.533-0.018C256.356,504.875,256.181,504.889,256.003,504.889z"></path> </g> <path style="fill:#fb3c3c;" d="M345.495,343.707c-1.781-5.441-5.675-9.938-10.806-12.48c-0.006-0.003-0.011-0.007-0.017-0.01 c-24.607-12.161-51.076-18.328-78.672-18.328c-27.588,0-54.054,6.164-78.657,18.321c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494c0.179,0,0.356-0.014,0.533-0.018 c0.319-0.007,0.637-0.011,0.953-0.033c0.006,0,0.011,0,0.017-0.001c7.367-0.519,13.989-4.827,17.428-11.443l1.417-2.726 l11.085-21.333l15.548-29.922l40.694-78.318l0.476-0.916C346.793,355.092,347.278,349.156,345.495,343.707z"></path> <path style="fill:#ffffff;" d="M256,504.889c-7.962,0-15.26-4.433-18.931-11.496l-1.417-2.726l-17.013-32.742l-40.421-77.791 l-9.894-19.039l-0.475-0.916c-2.642-5.087-3.127-11.024-1.344-16.472s5.683-9.95,10.823-12.49c0.004-0.001,0.01-0.004,0.014-0.007 c-0.004,0.003-0.01,0.004-0.016,0.007c-29.286,14.474-54.029,36.729-71.555,64.358c-18.022,28.417-27.55,61.301-27.55,95.093 c0,11.782,9.552,21.333,21.333,21.333h156.447v-7.111C256.001,504.889,256.001,504.889,256,504.889z"></path> <polygon style="fill:#3D6DEB;" points="218.64,457.924 235.652,490.667 224.567,469.333 "></polygon> <g> <path style="fill:#5286FA;" d="M257.486,504.836c-0.316,0.023-0.634,0.026-0.953,0.033 C256.852,504.862,257.171,504.859,257.486,504.836z"></path> <polygon style="fill:#5286FA;" points="287.433,469.333 276.348,490.667 343.673,361.095 302.979,439.411 "></polygon> <path style="fill:#5286FA;" d="M257.503,504.835c7.369-0.519,13.989-4.827,17.428-11.443 C271.492,500.009,264.869,504.317,257.503,504.835z"></path> </g> <path style="fill:#ffffff;" d="M168.896,7.215c-4.05,4.587-5.935,10.692-5.175,16.765l13.238,105.899 c5.057-8.314,11.406-15.753,18.739-22.079c6.003-5.18,12.663-9.614,19.858-13.129c12.223-5.975,25.947-9.338,40.444-9.338V0h-71.111 C178.769,0,172.946,2.628,168.896,7.215z"></path> <path style="fill:#ECB45C;" d="M215.556,94.67c-7.195,3.516-13.855,7.949-19.858,13.129c-7.333,6.327-13.682,13.766-18.739,22.079 c-8.503,13.979-13.403,30.379-13.403,47.9c0,50.974,41.471,92.444,92.444,92.444V85.333 C241.503,85.333,227.779,88.697,215.556,94.67z"></path> <path id="SVGCleanerId_0" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> <g> <path id="SVGCleanerId_0_1_" style="fill:#dc0404;" d="M177.343,331.21c-0.004,0.003-0.01,0.006-0.014,0.007 c-5.14,2.54-9.04,7.041-10.823,12.49c-1.783,5.449-1.298,11.385,1.344,16.472l0.475,0.916l9.894,19.039l40.421,77.791l5.928,11.409 l11.085,21.333l1.417,2.726c3.672,7.061,10.97,11.494,18.931,11.494v-192C228.412,312.889,201.946,319.053,177.343,331.21z"></path> </g> </g></svg>
                        </div>
                        <div id="nur-name" style="text-align: center;">${ele.Name.length<15?ele.Name:ele.Name.split(" ")[0]+" "+ele.Name.split(" ")[1]}</div>
                    </div>
                    <ul></ul>
            `;
            }
            const li = document.createElement("li");
            li.innerHTML = inner;
            ul.append(li);
            li.querySelector(".nur-box").setAttribute("Oid",ele._id);

            let uld= li.querySelector("ul");
            const lid = document.createElement("li");
            const li_box = document.createElement("div");
            li_box.classList.add("flex-nur");
            console.log(li);
            uld.append(lid);
            lid.append(li_box);

            ele.child.forEach(em => {
                const box = document.createElement("div");
                box.classList.add("nur-box");
                box.style.height = "8rem";
                box.style.width = "8rem";
                box.frontSize = '1rem';
                box.style.padding = "0.5em 0";
                li_box.append(box);
                let inner = `

                        <div class="toggle">
                            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M16.8786 28.3578C18.6048 27.9336 22.007 31.762 23.5343 33.4806L23.5345 33.4808C23.7192 33.6886 23.8764 33.8656 24 34.0004C24.1782 33.8182 24.4239 33.55 24.719 33.2278L24.719 33.2278C26.362 31.4343 29.537 27.9685 31.1214 28.3578C36.5255 29.6858 42 32.3937 42 36.4673V43.0007H6V36.4673C6 32.3937 11.4745 29.6858 16.8786 28.3578ZM34 35H36V37H34V39H32V37H30V35H32V33H34V35Z" fill="#ff4747"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M16.6087 4.38947C18.4727 3.8024 21.4654 3 24 3C26.5346 3 29.5273 3.8024 31.3912 4.38947C33.0421 4.90943 33.7937 6.7084 33.178 8.24763L30.9285 14.8714C30.7265 15.3763 30.1581 15.6273 29.6489 15.4363C25.8753 14.0212 22.1247 14.0212 18.3511 15.4363C17.8419 15.6273 17.2735 15.3763 17.0715 14.8714L14.822 8.24763C14.2063 6.7084 14.9579 4.90943 16.6087 4.38947ZM25 8H27V10H25V12H23V10H21V8H23V6H25V8Z" fill="#ff4747"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M19.3701 13.7497C17.9152 15.0338 17 16.9094 17 19C17 22.866 20.134 26 24 26C27.866 26 31 22.866 31 19C31 16.9094 30.0848 15.0338 28.6299 13.7497L29.9534 12.2502C31.8202 13.8979 33 16.3118 33 19C33 23.9705 28.9706 28 24 28C19.0294 28 15 23.9705 15 19C15 16.3118 16.1798 13.8979 18.0466 12.2502L19.3701 13.7497Z" fill="#ff4747"></path> </g></svg>
                        </div>
                        <div id="nur-name" style="text-align: center;">${em.Name.length<15?em.Name:em.Name.split(" ")[0]+" "+em.Name.split(" ")[1]}</div>
                `;
               box.innerHTML = inner;
               box.setAttribute("Oid",em._id);
               box.id = "nurse";

            });
        });
    });
    [...document.querySelector(".tree").querySelectorAll(".nur-box")].forEach(element=>{
        if(element.getAttribute("id") == "Admin"){
            element.addEventListener("click",adminclick);
        }else if(element.getAttribute("id") == "obser"){
            element.addEventListener("click",e=>{
                obserclick(element);
                addManageBar("ob", element.getAttribute("Oid"));
            });
        }else if(element.getAttribute("id") == "user"){
            element.addEventListener("click",e=>{
                userclick(element);
                addManageBar("user", element.getAttribute("Oid"));
            });
        }else if(element.getAttribute("id") == "nurse"){
            element.addEventListener("click",e=>{
                e.stopPropagation();
                nurseclick(element.getAttribute("Oid"));
            });
        }

    });
}
async function main() {
    graph = await createTree();
    creategraph();
    
}
main();
document.querySelector("#wardedit").addEventListener("click",e=>{
    editward();
});

// ---------------------------------------------------------------------------
// Edit / delete people in the organisation tree + admin account (Save button)
// ---------------------------------------------------------------------------
const esc = t => { const d = document.createElement("div"); d.textContent = t ?? ""; return d.innerHTML; };

async function post(url, body) {
    const res = await fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'include',
        body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) { alert(text || "Error"); return false; }
    return true;
}

function findPerson(kind, id) {
    for (const ob of graph.tree) {
        if (kind === "ob" && ob._id == id) return ob;
        for (const user of ob.child) {
            if (kind === "user" && user._id == id) return user;
            for (const nurse of user.child) {
                if (kind === "nurse" && nurse._id == id) return nurse;
            }
        }
    }
    return null;
}

// small modal form: fields = [{key,label,value,type}]
function formPopup(title, fields, { onSave, onDelete }) {
    const popup = document.createElement("div");
    popup.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:20;display:flex;align-items:center;justify-content:center;";
    popup.innerHTML = `<div style="background:#fff;border-radius:1rem;padding:1.5rem;width:min(420px,90%);display:flex;flex-direction:column;gap:.8rem;">
        <h2 style="margin:0;">${esc(title)}</h2>
        ${fields.map(f => `<label style="display:flex;flex-direction:column;font-size:.9rem;">${esc(f.label)}
            <input class="inputbox" data-key="${f.key}" type="${f.type || "text"}" value="${esc(f.value ?? "")}" placeholder="${esc(f.placeholder || "")}"></label>`).join("")}
        <div style="display:grid;grid-template-columns:${onDelete ? "1fr 1fr" : "1fr"};gap:.5rem;">
            <button class="button1 save">Save</button>
            ${onDelete ? '<button class="button2 del" style="background:#fff;border:1px solid #c0392b;color:#c0392b;">Delete</button>' : ""}
        </div>
    </div>`;
    popup.addEventListener("click", e => { if (e.target === popup) popup.remove(); });
    document.body.append(popup);
    const values = () => Object.fromEntries([...popup.querySelectorAll("input")].map(i => [i.dataset.key, i.value.trim()]));
    popup.querySelector(".save").addEventListener("click", async () => {
        if (await onSave(values())) { popup.remove(); location.reload(); }
    });
    if (onDelete) popup.querySelector(".del").addEventListener("click", async () => {
        if (!confirm(`Delete ${title.replace(/^Edit /, "")}?`)) return;
        if (await onDelete()) { popup.remove(); location.reload(); }
    });
}

function addManageBar(kind, id) {
    const box = [...document.querySelectorAll(".editing-box")].pop();
    if (!box || box.querySelector(".manage-bar")) return;
    const person = findPerson(kind, id);
    if (!person) return;
    const bar = document.createElement("div");
    bar.className = "manage-bar";
    bar.style.cssText = "display:flex;gap:.5rem;margin:.5rem 0;";
    bar.innerHTML = `<button class="button0 edit-person" style="padding:2px 12px;">Edit</button>
        <button class="button0 del-person" style="padding:2px 12px;border:1px solid #c0392b;color:#c0392b;background:#fff;">Delete</button>`;
    box.querySelector("#box-name").after(bar);
    const label = kind === "ob" ? "Branch-Head" : "Ward Leader";
    bar.querySelector(".edit-person").addEventListener("click", () => {
        const fields = kind === "ob"
            ? [{ key: "Name", label: "Name", value: person.Name }, { key: "Id", label: "Login Id", value: person.Id },
               { key: "password", label: "New password (leave empty to keep)", type: "password" }]
            : [{ key: "Name", label: "Name", value: person.Name }, { key: "email", label: "Email", value: person.email },
               { key: "password", label: "New password (leave empty to keep)", type: "password" }];
        formPopup(`Edit ${label} ${person.Name}`, fields, {
            onSave: v => post(kind === "ob" ? "/admin/updateob" : "/admin/updateuser",
                { id, ...v, password: v.password ? md5(v.password) : "" }),
            onDelete: () => post(kind === "ob" ? "/admin/deleteob" : "/admin/deleteuser", { id }),
        });
    });
    bar.querySelector(".del-person").addEventListener("click", async () => {
        if (!confirm(`Delete ${label} ${person.Name}?`)) return;
        if (await post(kind === "ob" ? "/admin/deleteob" : "/admin/deleteuser", { id })) location.reload();
    });
}

function nurseclick(id) {
    const nurse = findPerson("nurse", id);
    if (!nurse) return;
    formPopup(`Edit Nurse ${nurse.Name}`, [
        { key: "Name", label: "Name", value: nurse.Name },
        { key: "Id", label: "Nurse Id", value: nurse.Id },
        { key: "date", label: "Start year (e.g. 2018)", value: new Date(nurse.Date).getFullYear() },
    ], {
        onSave: v => post("/admin/updatenurse", { id, ...v }),
        onDelete: () => post("/admin/deletenurse", { id }),
    });
}

// "Admin username&password" Save button
document.addEventListener("click", async e => {
    const btn = e.target;
    if (!btn.matches || !btn.matches(".editing-box .button2") || btn.textContent.trim() !== "Save") return;
    const box = btn.closest(".editing-box");
    const email = box.querySelector("#name").value.trim();
    const passwords = [...box.querySelectorAll("#password")].map(i => i.value);
    if (passwords[0] !== passwords[1]) { alert("Passwords do not match"); return; }
    if (!email && !passwords[0]) { alert("Nothing to save"); return; }
    if (await post("/admin/account", { email, password: passwords[0] ? md5(passwords[0]) : "" })) {
        alert("Saved");
    }
});
