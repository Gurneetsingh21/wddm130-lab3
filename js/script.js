var tabTop=`<table>
    <thead>
        <tr><th>Name</th><th>Product</th><th>Qty</th><th>Sub Total</th><th>Total</th></tr>
    </thead>
    <tbody>`
var tabCt=``
var tabBot=`</tbody></table>`



var orderCount = 0;
var totalQty = 0;
var totalRevenue = 0; 




function getPrice(type){
    var price = 0;

    if(type == "laptop"){
        price = 1000;
    }else if (type ==  "tablet"){
        price = 600;
    }else{
        price = 400;
    }
    return price;
}

function calculateDiscount(subTotal, qty, promoCode){

    var discount = 0;

    if(qty >= 3){
        discount += subTotal * 0.10;

    }



    if(promoCode === "SAVE20"){
        discount += 20;
    }
    return discount;
}

function calculateFinalTotal(subTotal, discount){

    var taxableAmount = subTotal - discount;

    return taxableAmount * 1.13;
}

function validatewithRegExp(value, regEx){
    return regEx.test(value);
}


function updateSummary(){
    document.getElementById("summary").innerHTML = `<h3>Summary</h3>
    Total Orders: ${orderCount}<br>
    Total Quantity Ordered: ${totalQty}<br>
    Total Revenue: $${totalRevenue.toFixed(2)}`;
}




function processForm(){

    console.log("FORM RUNNING");

    var subTotal = 0;
    var total = 0;
    var discount = 0;

    var errors = "";

    var postPattern = /^[a-zA-Z]\d[a-zA-Z]\s\d[a-zA-Z]\d$/;
    var phonePattern = /^(\(\d{3}\)|\d{3})(\s|-)\d{3}(\s|-)\d{4}$/;

    var fm = document.forms["custform"];

    var name = fm["cname"].value.trim();
    var type = fm["ptype"].value;
    var qty = Number(fm["qty"].value);
    var promo = fm["pcode"].value;
    var postal = fm["postal"].value;
    var phone = fm["phone"].value;

    var validChars = 0;
    for(var i = 0; i < name.length; i++){
        if(name[i] != " "){
            validChars++;
        }
    }

    if(validChars < 2){
        errors += "Name must have at least 2 characters<br>";
    }

    if(!Number.isInteger(qty) || qty < 1){
        errors += "Quantity must be valid<br>";
    }

    if(!validatewithRegExp(postal, postPattern)){
        errors += "Postal code invalid<br>";
    }

    if(!validatewithRegExp(phone, phonePattern)){
        errors += "Phone invalid<br>";
    }


    if(errors !== ""){
        document.getElementById("right").innerHTML = errors;
        return false;
    }


    subTotal = getPrice(type) * qty;

    discount = calculateDiscount(subTotal, qty, promo);

    total = calculateFinalTotal(subTotal, discount);

    orderCount++;
    totalQty += qty;
    totalRevenue += total;

    tabCt += `<tr>
        <td>${orderCount}</td>
        <td>${name}</td>
        <td>${type}</td>
        <td>${qty}</td>
        <td>${subTotal.toFixed(2)}</td>
        <td>${discount.toFixed(2)}</td>
        <td>${total.toFixed(2)}</td>
    </tr>`;

    document.getElementById("right").innerHTML =
        tabTop + tabCt + tabBot;

    updateSummary();

    return false;
}