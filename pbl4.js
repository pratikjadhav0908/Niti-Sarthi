let opts=document.querySelector("#select")
let selects=document.querySelector("#lawid")
opts.addEventListener("change", (event)=>{
    console.log(event)
    const opt= opts.options[opts.selectedIndex];
    if(opt.value==="2"){
        selects.style="display:block";
        console.log("selected");
    }
})
