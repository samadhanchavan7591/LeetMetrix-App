document.addEventListener("DOMContentLoaded", function(){
    const searchButton =document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer= document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle= document.querySelector(".medium-progress");
    const hardProgressCircle=document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatsContainer = document.querySelector(".stats-cards");

     function validateUsername(username){
         if(username.trim() === " ") {
            alert("Username is not Empty");
            return false;
          }
             const regex =/^[a-zA-Z0-9_]{3,16}$/;
             const isMatching= regex.test(username);
             if(!isMatching){
              alert("Invalid Username" , username);

             }
             return username;

        }
      async function fetchUserDetails(username) {
        const url='https://leetcode.com/graphql/'; 
        try{
          searchButton.textContent="Searching ....";
          searchButton.disabled=true;
          const url='https://leetcode.com/graphql/';  
          const myHeaders = new Headers();
          const graphql=JSON.stringify
          const response= await fetch(url);
          if(!response.ok){
            throw new Error("unable to fetch the data");

          }
          const data =await response.json();
          console.log("Loading data:", data);
        } catch(error){
          statsContainer.innerHTML='<p> data Found<p>';
        }finally{
          searchButton.textContent="Search";
          searchButton.disabled=false;
        }

        
        
        
      }

   searchButton.addEventListener('click', function(){
    const username = usernameInput.value;
        console.log("login user", username);
    if(validateUsername(username)){
        fetchUserDetails(username);
    }
   })
})  