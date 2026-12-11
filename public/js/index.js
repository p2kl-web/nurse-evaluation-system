async function main() {
    const res = await fetch("/getNurses",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include',});
    const data = await res.json();
    
    console.log(data);
    let pos = [];
    data.forEach(element => {
        if(pos.length==0){
            pos.push({name:element.pos,count:1});
            console.log(pos);

            return;
        }
        let notfound=true;
        pos.forEach(e=>{
            if(e.name==element.pos){
                pos[pos.indexOf(e)].count+=1;
                notfound=false;

            }
        });
        if(notfound){
            pos.push({name:element.pos,count:1});

        }

    });
    for(let i=0;i<pos.length;i+=4){
        const box = document.createElement("div");
        box.classList.add("table");
        box.innerHTML=`
                <div class="a box">
                    <h1 style="font-size: 3.5rem;">${pos[i].count}</h1>
                    <div style="width: max-content;font-size: 1.25rem;">${pos[i].name}</div>
                </div>
                <div class="b box" style="display:${i+1<pos.length?"":"none"};">
                    <h1 style="font-size: 3.5rem;">${i+1<pos.length?pos[i+1].count:""}</h1>
                    <div style="width: max-content;font-size: 1.25rem;">${i+1<pos.length?pos[i+1].name:""}</div>
                </div>
                <div class="c box" style="display:${i+2<pos.length?"":"none"};">
                    <h1 style="font-size: 3.5rem;">${i+2<pos.length?pos[i+2].count:""}</h1>
                    <div style="width: max-content;font-size: 1.25rem;">${i+2<pos.length?pos[i+2].name:""}</div>
                </div>
                <div class="d box" style="display:${i+3<pos.length?"":"none"};">
                    <h1 style="font-size: 3.5rem;">${i+3<pos.length?pos[i+3].count:""}</h1>
                    <div style="width: max-content;font-size: 1.25rem;">${i+3<pos.length?pos[i+3].name:""}</div>
                </div>
        `;
        document.querySelector(".t-table").append(box);

    }
    const rs = await fetch("/getuser",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include',});
    const dat = await rs.json();
    document.querySelector(".header h1").innerHTML = "Hi "+dat.Name;
    document.querySelector(".header div").innerHTML = "ward: "+dat.wardName;
    document.querySelector(".head").innerHTML = data.length;
    
}
main();