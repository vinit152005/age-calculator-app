
  const birthDateE1 = document.getElementById("date");
     const buttonE1 = document.getElementById("btn");
    const displayE1 = document.getElementById("displayAge");

    function calculateAge(){
      const birthvalue = birthDateE1.value;
      if(birthDateE1.value === ""){
        alert("enter the birth date");
      }else{
        const age = getAge(birthvalue);
        displayE1.innerText = `your age is ${age} ${age > 1 ? "years" : "year"} old`;
      }
    }

    function getAge(birthvalue){
      const currentDate = new Date();
      const birthdate = new Date(birthvalue);
      let age = currentDate.getFullYear() - birthdate.getFullYear();

      return age;
    }

    buttonE1.addEventListener("click" , calculateAge);

