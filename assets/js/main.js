// // let paragraph=document.getElementsByTagName("p");
// // console.log(paragraph);

// // let sdu=document.getElementById("myP")
// // sdu.style.backgroundColor="red";
// // sdu.style.width="50%";
// // sdu.style.color="yellow";
// // sdu.classList.add("ikinci-paragraph");
// // console.log(myP);

// // let divler=document.getElementsByClassName("my-paragraph");
// // console.log(divler);



// // //Query Selector and Query Selector All
// // let nodeList=document.querySelectorAll(".my-paragraph");
// // // for (let i = 0; i < nodeList.length; i++) {
// // //    nodeList[i].style.backgroundColor="red"; 
// // // }

// // nodeList.forEach(item=>item.style.background="yellow");

let listItem = document.querySelector("#myList")
// // // console.log(listItem);

// myInp.onchange=()=>{
//     kasdhfgjsxnkl
// }
let myInp = document.querySelector('#myInp')
let myForm = document.querySelector('#myForm');
console.log(myForm);
myForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let myInpValue = myInp.value.trim();
    if (myInpValue === null || myInpValue === "") {
        alert("Bosh saxlama ay bala!")
    }
    else {
        let list = document.createElement("li");
        list.innerText = myInpValue;
        listItem.appendChild(list);
        myInp.value = "";
    }
})
// btn.onclick


// let btn=document.querySelector('button');
// btn.addEventListener('click',function(){
// let myInpValue=myInp.value.trim();
// console.log(myInpValue);
//     if (myInpValue===null || myInpValue==="") {
//         alert("Bosh saxlama ay bala!")
//     }
//     else{
//         let list=document.createElement("li");
//         list.innerText=myInpValue;
//         listItem.appendChild(list);
//     }
//     myInp.value="";
// })

// myForm.addEventListener('')


