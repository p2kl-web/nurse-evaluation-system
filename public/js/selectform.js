async function fetchward() {
    const res = await fetch("/getAllward",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include'
        }
    );
    const ward =res.json();
    return ward;
    
    
}
async function main() {
    const wards = await fetchward();
    wards.forEach(ward => {
        const btn = document.createElement("div");
        btn.classList.add("nurse");
        btn.addEventListener("click",e=>{
            
            localStorage.setItem("ward",ward.id);
            window.location = "preform.html";
        });
        console.log(ward);
        btn.innerHTML = `
        <div class="design-box1" id="${ward.id}">
            <h2 style="width: fit-content;">${ward.Name}</h2>
            <div class="toggle">></div>
        </div>`;
        
        document.querySelector(".Nurses").append(btn);
    });
}
main();