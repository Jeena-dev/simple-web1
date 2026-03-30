function showMessage(){
    alert("Thanks for clicking! 🚀")
}





function handleSubmit(event){
    console.log("Hi");
    event.preventDefault();//dont refresh the page

    
    document.getElementById("formMessage").textContent=
    "Form submitted Successfully!"
    return false;
}