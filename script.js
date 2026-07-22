/// ===============================
// KHU FANCY NAME
// script.js v2
// ===============================


function generateFonts() {

    const input = document.getElementById("text").value.trim();
    const results = document.getElementById("results");

    results.innerHTML = "";

    if(input === ""){
        results.innerHTML = `
        <div class="font-box">
        <span class="font-text">
        Enter Your Name First ✨
        </span>
        </div>`;
        return;
    }


    fonts.forEach((style)=>{

        const output = style.convert(input);


        const box = document.createElement("div");
        box.className="font-box";


        box.innerHTML=`

        <div>
            <strong>${style.name}</strong>
            <br><br>
            <span class="font-text">
            ${output}
            </span>
        </div>


        <button class="copy-btn">
        📋 Copy
        </button>

        `;


        const copyButton =
        box.querySelector(".copy-btn");


        copyButton.onclick=()=>{

            navigator.clipboard.writeText(output);

            copyButton.innerHTML="Copied ✅";


            setTimeout(()=>{
                copyButton.innerHTML="📋 Copy";
            },1500);

        };


        results.appendChild(box);

    });

}



// Enter key support

document
.getElementById("text")
.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        generateFonts();
    }

});




// Service Worker Register

if("serviceWorker" in navigator){

window.addEventListener("load",()=>{

navigator.serviceWorker.register("sw.js")

.then(()=>{
console.log("Service Worker Active");
})

.catch(()=>{
console.log("Service Worker Failed");
});


});

}