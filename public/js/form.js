const queue =[];
let index = 0;
if(localStorage.getItem("nurse")==undefined){
    window.location="index.html";
}
const nurse = JSON.parse(localStorage.getItem("nurse"));
const test = localStorage.getItem("test");
async function fetchTest() {

    const ward = localStorage.getItem("ward");
    const res = await fetch("/getTest",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include'
        ,body:JSON.stringify({
            ward:ward
        })
        }
    );
    const data = await res.json();
    document.querySelector(".test-name").innerHTML=data["Name"];
    data.test.forEach(test => {
        test.score = null;
        test.comment = null;
        queue.push(test);
        
    });
    queue.push("");
    return;
}

function createtest(test){
    const form = document.querySelector(".form");
    form.querySelector("h2").innerHTML=test["test-name"];
    window.scrollTo(0, 0);
    test.exam.forEach(exam=>{
        const box = document.createElement("div");
        box.classList.add("form-box");
        form.append(box);
        box.innerHTML=`<h3>${exam["exam-name"]}</h3>
                <div class="form-choice">
                    <label class="choice">
                        <input type="radio" style="display: none;" value="2" id="2">
                        <div class="radio-button"></div>Complete practice
                    </label>
                    <label class="choice">
                        <input type="radio" style="display: none;" value="1" id="1">
                        <div class="radio-button"></div>Incomplete practice
                    </label>
                    <label class="choice">
                        <input type="radio" style="display: none;" value="0" id="0">
                        <div class="radio-button"></div>Not practicing
                    </label>
                    
                </div>
                <div style="width: 100%;">
                    <div class="input-container">
                        <input  class="inputbox" placeholder="Comment..." value="${exam.comment!=null? exam.comment:""}">
                        <div class="toggle-error"></div>
                        <span class="toggle-error2">!</span>
                    </div>
                </div>`;
        
        const choices = box.querySelector(".form-choice");
        [...choices.querySelectorAll(".choice")].forEach(choice=>{
            const choice_input = choice.querySelector("input");
            
            choice_input.addEventListener("input",e=>{
                exam.score = choice_input.value;
                
                [...choices.querySelectorAll(".choice")].forEach(ch=>{
                    const choice_input1 = ch.querySelector("input");
                    if( choice_input.value!= choice_input1.value){
                        choice_input1.checked = 0;
                    }
                });
            });
            if(exam.score!=null){
                if(exam.score==choice_input.value){
                    choice_input.click();
                }
            }
        });
        box.querySelector(".inputbox").addEventListener("input",e=>{
            exam.comment = e.target.value;
        });
             
    });
    if(index==queue.length-2){
        
        const box = document.createElement("div");
        box.style.width = "100%";
        box.style.display="flex";
        box.style.flexDirection="column";
        box.style.gap="10px";

        box.innerHTML = `
        <h3>Development Approach</h3>
        <div class="input-container">
            <textarea class="inputbox textarea" rows="5" placeholder="Development Approach....">${queue[index+1]}</textarea>
            <div class="toggle-error"></div>
            <span class="toggle-error2">!</span>
        </div>`;
        box.querySelector("textarea").addEventListener("input",e=>{
        
            
            queue[index+1]=e.target.value;
            
        });
        
        form.append(box);
    }
    const box = document.createElement("div");
    box.innerHTML = `
        <div style="display: grid;grid-template-columns: 1fr 1fr;gap: 1rem;">
                <div class="outter">
                    <button class="button2" id="back">Back</button>
                </div>
                <div class="outter">
                    <button class="button1" id="next">Next</button>
                </div>

        </div>
    `;
    form.append(box);
    if(index==queue.length-2){
        document.querySelector("#next").innerHTML="Save";
        box.querySelector("#next").addEventListener("click",async e=>{
            const unanswered = queue.filter(t=>t && typeof t === 'object')
                .reduce((n,t)=>n+t.exam.filter(ex=>ex.score==null).length,0);
            if(unanswered && !confirm(`ยังไม่ได้ให้คะแนน ${unanswered} ข้อ (จะนับเป็น 0) ต้องการบันทึกหรือไม่?`)){
                return;
            }
            document.querySelector(".loading-container").style.display = "flex";
            const res = await fetch("/saveNurseTest",{method:'POST'
                ,headers:{'Content-Type': 'application/json'}
                ,credentials: 'include',
                body:JSON.stringify({
                    nur:nurse.id,
                    test:queue,
                    ward:localStorage.getItem("ward"),
                    development:queue[queue.length-1] || ''
                })
                }
            );
            document.querySelector(".loading-container").style.display = "none";
            if(!res.ok){
                alert("บันทึกไม่สำเร็จ กรุณาลองใหม่");
                return;
            }
            const saved = await res.json();
            localStorage.setItem("lastResult",JSON.stringify(saved.result));
            localStorage.removeItem("nurse");
            localStorage.removeItem("test");
            localStorage.removeItem("ward");
            localStorage.setItem("nurse",JSON.stringify(nurse));
            window.location="afteform.html";
            
        });
    }else{
        box.querySelector("#next").addEventListener("click",e=>{
            document.querySelector(".form").innerHTML="<h2></h2>";
            index+=1;
            
            const nowtest = queue[index];
            createtest(nowtest);
        });
    }
    box.querySelector("#back").addEventListener("click",e=>{
        
        document.querySelector(".form").innerHTML="<h2></h2>";
        
        index-=1;
        if(index==-1){
            localStorage.removeItem("nurse");
            localStorage.removeItem("test");
            window.location="preform.html";
        }
        const nowtest = queue[index];
        createtest(nowtest);
    });
}

async function main() {
    
    document.getElementById("name").innerHTML = nurse.Name;
    document.getElementById("id").innerHTML = nurse.Id;
    document.getElementById("pos").innerHTML = nurse.pos || "-";
    // autosave the draft once (not once per page step)
    setInterval(() => {
        localStorage.setItem("test",JSON.stringify({nur:nurse.id,test:queue}));
    }, 500);
    if(test ==undefined){
        await fetchTest();
    }else{
        const temp = JSON.parse(test);
        if(temp.nur==nurse.id){
            temp.test.forEach(test => {
                queue.push(test);
                
            });
            console.log(queue);
            
        }else{
            await fetchTest();
            localStorage.removeItem("test");
            
        }
        
    }
    
    const nowtest = queue[index];
    createtest(nowtest);
    
    
}
main();