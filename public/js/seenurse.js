async function fetchNurse() {

    const res = await fetch("/getNurses",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include'
        
        }
    );
    const nurse =res.json();
    return nurse;
    
    
}
async function main() {
    const nurses = await fetchNurse();
    nurses.forEach(nurse => {
        const btn = document.createElement("div");
        btn.classList.add("nurse");
        btn.addEventListener("click",e=>{
            localStorage.setItem("nurse",JSON.stringify(nurse));
            
            window.location = "seeonenur.html";
        });
        btn.innerHTML = `
        <div class="design-box1">
            <h2 style="width: fit-content;">${nurse.Name}</h2>
            <div style="display: flex;gap: 6px;align-items: center;"><label style="font-size: 0.8rem;">${nurse.pos}</label><div style="width: max-content;">Id ${nurse.Id} (${nurse.testing.length} tests)</div></div>
            <div class="toggle">></div>
        </div>`;
        document.querySelector(".Nurses").append(btn);
    });
}
main();