/** File : validator.js **/

function checkFirstName() {            
            let fname = document.getElementById("FirstName").value;
            let usererr = document.getElementById("username-err");
            
            if (fname.trim().length < 3) {
                usererr.textContent = "Username ต้องมีอย่างน้อย 3 ตัวอักษร";
                return false;
            } else {
                usererr.textContent = null;
                return true;
            }
}

function checkProvince() {  
    let province = document.getElementById("Province").value; 
    if (province == "00" ) {       
    }

} 

document.getElementById("FirstName").addEventListener("input",checkFirstName);

document.getElementById("myForm").addEventListener("submit",function (){

    preventDefault();

    let isNameOk = checkFirstName();
    let isDrinkOk = checkProvince();

    

});