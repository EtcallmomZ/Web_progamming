/** File : script.js **/


/* Funtion Area */


// NameProductChecking
function checkProductName() {

    let pName = document.getElementById("TagName").value;
    let UserError = document.getElementById("name-error")

    if (pName.trim().length < 3 || pName.trim().length > 100) {
        UserError.textContent = "ต้องมีอย่างน้อย 3-100 ตัวอักษร";
    }

    else {
        UserError.textContent = null;

    }

}


function checkProductCode() {

    let pCOde = document.getElementById("CodeName").value.trim();
    let UserError = document.getElementById("code-error");

    const Allowed = /^[A-Za-z0-9-]{4,20}$/;


    if(!Allowed.test(pCOde)){
        UserError.textContent = "รหัสสินค้าต้องเป็นภาษาอังกฤษ ตัวเลข หรือขีด (-) ความยาว 4-20 ตัวอักษร"
    }
    else{
        UserError.textContent = null;
    }

}


function checkBrandName() {

    let bName = document.getElementById("BrandName").value;
    let UserError = document.getElementById("brand-error")

    if (bName.trim().length < 2 ) {
        UserError.textContent = "ต้องมีอย่างน้อย 2 ตัวอักษร";
    }

    else {
        UserError.textContent = null;

    }

}


function checkOption()
{
    let Option = document.getElementById("Seller").value;
    let UserError = document.getElementById("option-error");

    if(Option == "00"){
        UserError.textContent = "กรุณาเลือกหมวดหมู๋";
    }
    else{
        UserError.textContent = null
    }


}


function checkCpu()
{
    let CPU = document.getElementById("checkCPU").value;
    let UserError = document.getElementById("cpu-error");

    if(CPU.trim().length < 4){
        UserError.textContent = "ชื่อ CPU ที่ถูกต้อง อย่างน้อย 4 ตัวอักษร";

    }
    else{
        UserError.textContent = null;
    }
}


function checkRam()
{
    let RAM = document.getElementById("checkRAM").value;
    let UserError = document.getElementById("ram-error");

    if(RAM < 4 || RAM > 1024 )
    {
        UserError.textContent = "ต้องเป็นจำนวนเต็มระหว่าง 4 ถึง 1024 GB"
    }
    else{
        UserError.textContent = null;
    }


}


function checkStorage()
{
    let Storage = document.getElementById("checkstorage").value;
    let UserError = document.getElementById("storage-error")

    if (Storage < 128 || Storage > 1648)
    {
        UserError.textContent = "ต้องเป็นจำนวนเต็มระหว่าง 128 ถึง 16384 GB"
    }
    else{
         UserError.textContent = null;
    }
    

}


function checkGpu()
{
    let GPU = document.getElementById("checkGPU").value;
    let UserError = document.getElementById("gpu-error");

    if(GPU.trim().length < 5 || GPU.trim().length > 30){
        UserError.textContent = "ชื่อการ์ดจอที่ถูกต้อง อย่างน้อย 5-30 ตัวอักษร";

    }
    else{
        UserError.textContent = null;
    }
}


function checkPrice(){

    let Bath = document.getElementById("checkprice").value;
    let UserError = document.getElementById("price-error");

    const priceAllowed = /^\d+(\.\d{1,2})?$/;

    if(!priceAllowed.test(Bath)){
        UserError.textContent = "ต้องมีทศนิยมไม่เกิน 2 ตำแหน่ง";

    }
    else{
        UserError.textContent = null;
    }
}


function checkSum(){

    let Summary = document.getElementById("summary").value
    let UserError = document.getElementById("sum-error");

    if(Summary < 0 || Summary > 1000){
        UserError.textContent = "จำนวนเต็มระหว่าง 0 ถึง 1,000";

    }
    else{
        UserError.textContent = null;
    }
}

function checkComment(){

    let Comment = document.getElementById("textarea").value
    let UserError = document.getElementById("comment-error");

    if(Comment.trim().length < 20 || Comment.trim().length > 500){
        UserError.textContent = "ต้องมีอย่างน้อย 20-500 ตัวอักษร";

    }
    else{
        UserError.textContent = null;
    }
}