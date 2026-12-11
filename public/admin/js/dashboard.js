const filter = {
    form:[],
    ward:[],
    obse:[],
    pos:[]
}
let first =true;
let alldata = [];
let lineChart,barChart;
const createdataset = async (data,filter)=>{
    
    alldata = data;
    if(first){
        data.Jpos.forEach(pos=>{
            filter.pos.push(pos._id);
        });
        
        
        data.observers.forEach(obse=>{
            filter.obse.push(obse._id);
            obse.personnel.forEach(war => {
                data.users.forEach(w=>{
                    if(war== w._id){
                        filter.ward.push(war);
                        return;
                    }
                })
            });
        });
        
        first=false;
    }
    console.log(filter);
    let dataset = [];
    const d = new Date();
    const time = d.getTime();

    for(nur of data.nurse){
        nur.testing.forEach(t=>{
            data.nurse[data.nurse.indexOf(nur)].testing[nur.testing.indexOf(t)].check=false;

        });
        for(pos of data.Jpos){
            let findval=-1;
            for(p of filter.pos){

                if(p==pos._id){
                    findval=pos;
                    break;
                }
            }
            if(findval==-1){
                continue;
            }
            let i=data.Jpos.indexOf(findval);
            console.log(i);
            
            if(i+1==data.Jpos.length){
                nur.testing.forEach(t=>{
                    nur.testing.forEach(t=>{

                        if(t.date-nur.Date>=data.Jpos[i].yearsOfExperience){
                            data.nurse[data.nurse.indexOf(nur)].testing[nur.testing.indexOf(t)].check=true;
                        }
                        return;
                    });
                });
                continue;

            }
            if(time-nur.Date<data.Jpos[i+1].yearsOfExperience&&time-nur.Date>=data.Jpos[i].yearsOfExperience){
                nur.testing.forEach(t=>{
                    
                    if(t.date-nur.Date<data.Jpos[i+1].yearsOfExperience&&t.date-nur.Date>=data.Jpos[i].yearsOfExperience){
                        console.log(data.Jpos[i]);
                        data.nurse[data.nurse.indexOf(nur)].testing[nur.testing.indexOf(t)].check=true;
                    }
                });
            }
            
           
        }
        console.log(data.nurse);

        //form
        for(f of nur.testing){
            let find = false;
            for(rf of filter.form){
                if(f.Id==rf&&(f.check)){
                    find=true;
                    break;
                }
            }
            if(!find){
                data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(f)].check=false;
            }
            
        }


        //obser&&ward
        let ch = false;
        for(o of data.observers){
            if(filter.obse.length == 0){
                nur.testing.forEach(t=>{
                    data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check = false;
                });
            }
            for(fo of filter.obse){
                if(fo==o._id){
                    
                    for(w of o.personnel){
                        if(!ch){
                            ch=true;
                        }
                        let find = false;
                        for(fw of filter.ward){
                            if(w==fw){
                                find=true;
                                break;
                            }
                        }
                        
                        if(!find){
                            for(nur of data.nurse){
                                if(nur.personnel==w){
                                    
                                    nur.testing.forEach(t=>{
                                        if(data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check){
                                            data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check = false;

                                        }
                                    });

                                }
                            }

                        }
                    }
                    if(o.personnel.length==0&&!ch){
                        nur.testing.forEach(t=>{
                            if(data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check){
                                data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check = false;

                            }
                        });
                    }else if(ch){
                        nur.testing.forEach(t=>{
                            
                            if(!data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check){
                                data.nurse[data.nurse.indexOf(nur)].testing[data.nurse[data.nurse.indexOf(nur)].testing.indexOf(t)].check = true;

                            }
                        });
                    }

                    
                    break;
                }
            }
        }

        
    }
    console.log(data.nurse);
    for(nur of data.nurse){
        for(t of nur.testing){
            if(t.check){
                dataset.push(t);
            }
        }
    }

    return dataset;
}


const line= (dataset)=>{
    const ctx = document.getElementById('lineChart').getContext('2d');
    const monthsEnglish = Array.from({ length: 12 }, (_, i) => {
        const date = new Date(0, i);
        return date.toLocaleString("en-US", { month: "long" });
      });
      
    console.log(monthsEnglish);
    let sarr = [0,0,0,0,0,0,0,0,0,0,0,0];
    let iarr = [0,0,0,0,0,0,0,0,0,0,0,0];
    let arr = [];
    console.log(dataset);
    dataset.forEach(f=>{
        const thatDate = new Date(f.date);
        const Month = thatDate.toLocaleString("en-US", { month: "long" });
        sarr[monthsEnglish.indexOf(Month)]+=f.percent;
        iarr[monthsEnglish.indexOf(Month)]++;
        
    });
    for(let i=0;i<12;i++){
        arr[i]=sarr[i]/iarr[i];
    }
    
    if(lineChart){
        lineChart.destroy();
    }
      
    lineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthsEnglish, // แกน X
            datasets: [{
                label: 'Average score (%)', // ชื่อชุดข้อมูล
                data: arr, // ข้อมูล
                borderColor: '#4CAF50', // สีเส้น
                backgroundColor: 'rgba(76, 175, 80, 0.2)', // สีพื้นหลังใสๆ
                fill: true, // เติมสีใต้เส้น
                tension: 0.4 // ความโค้งของเส้น
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Chart showing percentage scores of nurses.'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Month'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'percentage score'
                    },
                    beginAtZero: true,
                    ticks: {
                        stepSize: 10,
                        min:0,
                        max:100 // ระยะห่างระหว่าง ticks
                    }
                }
                
            }
        }
    });
}
const bar = (dataset)=>{
    const ctx = document.getElementById('barChart').getContext('2d');
    let pcount=0;
    let fcount=0;
    for(f of dataset){
        if(f.percent>=f.pass){
            pcount++;
        }else{
            fcount++;

        }
    }

    if(barChart){
        barChart.destroy();
    }
      

    barChart = new Chart(ctx, {
        type: 'bar', // ประเภทแผนภูมิ: แท่ง
        data: {
            labels: ['pass', 'fail'], // แกน X
            datasets: [{
                label: 'quantity', // ชื่อชุดข้อมูล
                data: [pcount, fcount], // ข้อมูล
                backgroundColor: [
                    '#4CAF50', '#FF9800'
                ], // สีของแท่งแต่ละอัน
                borderColor: '#333', // สีขอบของแท่ง
                borderWidth: 1 // ความหนาของขอบ
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                title: {
                    display: true,
                    text: 'Bar chart showing the number of people passing and fail.'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'criterion'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Number of nurse '
                    },
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1, // ระยะห่างระหว่าง ticks
                    }
                }
            }
        }
    });
}
const cir = (dataset)=>{
    const chart = [...document.querySelectorAll('.chart')];
    
    chart.forEach(c=>{
        console.log(c.parentNode);
        const label = c.parentNode.querySelector('.chart-label label');
        let pcount=0;
        let count =0;
        for(f of dataset){
            if(f.percent>=parseInt(c.parentNode.getAttribute("pass"))){
                pcount++;
            }
            count++;
        }
        let color = [];
        if(c.parentNode.getAttribute("pass")=="80"){
            color[0]="#4ff854";
            color[1]="#bdffb3"
        }
        else if(c.parentNode.getAttribute("pass")=="60"){
            color[0]="#ded533";
            color[1]="#e3de84";
        }else if(c.parentNode.getAttribute("pass")=="50"){
            color[0]="#d41343";
            color[1]="#d1778e";
        }

        let passPercentage = Math.floor(pcount/count*100);
        let failPercentage = Math.floor((1-(pcount/count))*100);
        if(count==0){
            passPercentage=0;
            failPercentage=0;
        }
        
        c.style.background = `conic-gradient(
        ${color[0]} 0% ${passPercentage}%,
        ${color[1]} ${failPercentage}% 100%`;
        label.innerHTML = `${c.parentNode.getAttribute("pass")}% pass <br> is ${passPercentage}%`;

    });
    
}
async function re(){
    const dataset = await createdataset(alldata,filter);
    line(dataset);
    cir(dataset);
    bar(dataset);
}
async function main() {
    let rdataset = {};
    const res = await fetch("/admin/getward_N",{method:'POST'
        ,headers:{'Content-Type': 'application/json'}
        ,credentials: 'include'
        });
    const data =  await res.json();
    const dataset = await createdataset(data,filter);
    console.log(dataset);
    line(dataset);
    cir(dataset);
    bar(dataset);
    alldata.Jpos.forEach(e=>{
        const box= document.createElement('button');
        document.querySelector("#pos div").append(box);
        box.id = "cat";
        box.innerHTML = e.name;
        box.type = "pos";
        box.classList.add("button0");
        box.setAttribute("click",true);
        box.style.border="2px solid red";

        box.setAttribute("Oid",e._id);

        box.addEventListener("click",async e=>{
            if(box.getAttribute("click")=="true"){
                box.setAttribute("click",false);
                box.style.border="";
                const newfil = [];

                filter.pos.forEach(e=>{
                    if(box.getAttribute("Oid")!=e){
                        newfil.push(e);
                    } 
                });
                console.log(newfil);

                filter.pos = newfil;
                console.log(newfil);
                await re();

       
            }else{

                box.setAttribute("click",true);
                box.style.border="2px solid red";

                filter.pos.push(box.getAttribute("Oid"));
                await re();

            }
            
        });
    });

    let i=true;
    alldata.wards.forEach(e=>{
        const box= document.createElement('button');
        document.querySelector("#ward div").append(box);
        box.id = "cat";
        box.innerHTML = e.Name;
        box.type = "form";
        box.classList.add("button0");
        box.setAttribute("click",false);

        box.setAttribute("Oid",e._id);
        box.classList.add("ward");
        box.style.fontSize = "0.8rem";
        box.style.color = e.fontColor;
        box.style.backgroundColor = e.color;
                
        box.addEventListener("click",async e=>{
            [...document.querySelectorAll(".ward")].forEach(e=>{
                if(e.getAttribute("click")=="true"&&e!=box){
                    box.click();
                }
            })
            if(box.getAttribute("click")=="true"){
                box.setAttribute("click",false);
                box.style.border="";
                
                const newfil = [];

                filter.form.forEach(e=>{
                    if(box.getAttribute("Oid")!=e){
                        newfil.push(e);
                    } 
                });

                filter.form = newfil;
                await re();
                document.querySelector("#hea h1").innerHTML = `Dash board`;


       
            }else{

                box.setAttribute("click",true);
                box.style.border="2px solid red";
                document.querySelector("#hea h1").innerHTML = `Dash board<br>${e.target.innerHTML}`;

                filter.form.push(box.getAttribute("Oid"));
                await re();

            }
            
        });
        if(i){
            console.log(box);
            box.click();
            i=false;
        }
    });

    alldata.observers.forEach(e=>{
        const box= document.createElement('button');
        document.querySelector("#obc div").append(box);
        box.id = "cat";
        box.innerHTML = e.Name;
        box.type = "obc";
        box.classList.add("button0");
        box.setAttribute("click",true);
        box.style.border="2px solid red";

        box.setAttribute("Oid",e._id);
        let ob =e;
        console.log(ob);

        box.addEventListener("click",async e=>{
        console.log(ob);

            if(box.getAttribute("click")=="true"){
                console.log(1);
                box.setAttribute("click",false);
                box.style.border="";

                const newfil = [];

                filter.obse.forEach(e=>{
                    if(box.getAttribute("Oid")!=e){
                        newfil.push(e);
                    } 
                }); 
                console.log(ob.personnel);

                ob.personnel.forEach(w => {
                    [...document.querySelectorAll("#usr .button0")].forEach(e=>{
                        if(e.getAttribute("Oid")==w){
                            if(e.getAttribute("check")=="true"){
                                e.click();
                            }
                            e.style.display="none";
                        }
                    });
                });

                filter.obse = newfil;
                
                await re();

       
            }else{

                box.setAttribute("click",true);
                box.style.border="2px solid red";

                filter.obse.push(box.getAttribute("Oid"));
                ob.personnel.forEach(w => {
                    [...document.querySelectorAll("#usr .button0")].forEach(e=>{
                        if(e.getAttribute("Oid")==w){
                            if(e.getAttribute("check")=="false"){
                                e.click();
                            }
                            e.style.display="";
                        }
                    });
                });
                await re();

            }
            
        });
    });

    alldata.users.forEach(e=>{
        const box= document.createElement('button');
        document.querySelector("#usr div").append(box);
        box.id = "cat";
        box.innerHTML = e.wardName;
        box.type = "usr";
        box.classList.add("button0");
        box.setAttribute("click",true);
        box.style.border="2px solid red";

        box.setAttribute("Oid",e._id);

        box.addEventListener("click",async e=>{
            console.log(1);
            if(box.getAttribute("click")=="true"){
                box.setAttribute("click",false);
                box.style.border="";

                const newfil = [];
                filter.ward.forEach(e=>{
                    console.log(e);
                    console.log([box.getAttribute("Oid"),e]);

                    if(box.getAttribute("Oid")!=e){
                        newfil.push(e);
                    } 
                });

                filter.ward = newfil;
                await re();

       
            }else{

                box.setAttribute("click",true);
                box.style.border="2px solid red";

                filter.ward.push(box.getAttribute("Oid"));
                await re();

            }
            
        });
    });

    

    document.querySelector(".popup").addEventListener("click",e=>{
        if(e.target.classList == "popupback"){
            document.querySelector(".popup").style.display = "none";
        }
        
    })
}
main();