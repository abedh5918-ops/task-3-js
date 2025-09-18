let phone=['iphone 11','iphone 12','iphone 13']
console.table(phone);

function showPhone(){
    console.clear()
    console.table(phone)
}

function addPhone(){
    let mkanAlEdhfh=prompt("هنضيف التليفون في(start or end or in half)");
    if(mkanAlEdhfh=='start'){
        let addPhones=prompt("add name phone");
        phone.unshift(addPhones)
        showPhone();
    }else if(mkanAlEdhfh=='end'){
        addPhones=prompt("add name phone");
        phone.push(addPhones);
        showPhone()

    }else if(mkanAlEdhfh=='in half'){
        let addIndexPhones= +prompt("enter index phone");
        addPhones=prompt("add name phone");
        phone.splice(addIndexPhones,0,addPhones);
        showPhone()

    }else if(mkanAlEdhfh!="start" || "end" || "in half"){
        console.log('اكتب مكان صحيح')
        
    }
 
}


function editPhone(){
    let editPhones= +prompt("هتعدل التليفون رقم كام");
    let nameNewPhone=prompt("enter name new phone");
    phone.splice(editPhones,1,nameNewPhone);
    showPhone()

    
}

function deletePhone(){
    let deletePhones=prompt("هتمسح التليفون من (start or end or in half)");
    if(deletePhones=='start'){
       phone.shift();
       showPhone()
    }else if(deletePhones=='end'){
        phone.pop();
        showPhone()
    }else if(deletePhones=='in half'){
        let=addIndexPhones=prompt('enter index phones')
        
        phone.splice(addIndexPhones,1)
        showPhone()
    }else if(deletePhones !== "start" || "end" || "in half"){
        console.log("ادخل مكان صحيص")
    }
       
        
    
}

// start functions to price

let price=[1100,1200,1300]
console.table(price)

function showPrices(){
    console.clear();
    console.table(price)
}

function addPrice(){
    let mkanAlEdhfh=prompt('هتضيف السعر في (start or end or in half)');
    if(mkanAlEdhfh=='start'){
        let newPrice= +prompt('enter new price');
        price.unshift(newPrice);
        showPrices()
    }else if(mkanAlEdhfh=='end'){
        newPrice= +prompt('enter new price');
        price.push(newPrice)
        showPrices()
    }else if(mkanAlEdhfh=='in half'){
        addIndexPrice= +prompt('enter index price');
        newPrice= +prompt('enter new price');
        price.splice(addIndexPrice,0,newPrice);
        showPrices()
    }else if(mkanAlEdhfh!=='start' || 'end' || 'in half'){
        console.log('ادخل مكان صحيح');
    }
    
}



function editprice(){
    let editprices= +prompt('enter index price');
    let newPrice= +prompt('enter new price');
    price.splice(editprices,1,newPrice);
    showPrices()
}



function deletePrice(){
    let mkanAlDelet=prompt('هتمسح السعرفي(start or ind or in half)');
    if(mkanAlDelet==='start'){
        price.shift();
        showPrices();
    }else if(mkanAlDelet==='end'){
        price.pop();
        showPrices();

    }else if(mkanAlDelet==='in half'){
        let indexPrice=prompt('enter index price');
        price.splice(indexPrice,1);
        showPrices();
    }else if(mkanAlDelet!=='start'||'end'||'in half'){
        console.log('ادخل مكان صحيح')
    }

}




// start functions quantity

let quantity=[28,9,34]
console.table(quantity)

function showquantity(){
    console.clear();
    console.table(quantity)
}

function addQuantity(){
    let mkanAlEdhfh=prompt('هتضيف الكميه من (start or end or in half)');
    if(mkanAlEdhfh=='start'){
        let newquantity= +prompt('enter new quantity');
        quantity.unshift(newquantity);
        showquantity()
    }else if(mkanAlEdhfh=='end'){
        newquantity= +prompt('enter new quantity');
        quantity.push(newquantity)
        showquantity()
    }else if(mkanAlEdhfh=='in half'){
        addIndexquantity= +prompt('enter index quantity');
        newquantity= +prompt('enter new quantity');
        quantity.splice(addIndexquantity,0,newquantity);
        showquantity()
    }else if(mkanAlEdhfh!=='start' || 'end' || 'in half'){
        console.log('ادخل مكان صحيح');
    }
    
}



function editQuantity(){
    let editquantity= +prompt('enter index quantity');
    let newquantity= +prompt('enter new quantity');
    quantity.splice(editquantity,1,newquantity);
    showquantity()
}



function deleteQuantity(){
    let mkanAlDelet=prompt('هتمسح الكميه من (start or and in half)');
    if(mkanAlDelet==='start'){
        quantity.shift();
        showquantity();
    }else if(mkanAlDelet==='end'){
        quantity.pop();
        showquantity();

    }else if(mkanAlDelet==='in half'){
        let indexquantity=prompt('enter index quantity');
        quantity.splice(indexquantity,1);
        showquantity();
    }else if(mkanAlDelet!=='start'||'end'||'in half'){
        console.log('ادخل مكان صحيح')
    }

}
