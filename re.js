 
 try{   
    const name= prompt(("Enter your name"));
      if(!name)
        alert( "Name not entered. Exiting...")
    else{
       
         if (confirm(`Hello ${name}! Do you want to order food`)) {
           let item = Number( prompt("1 = Pizza (₹150)\n2 = Burger (₹100)\n3 = Sandwich (80)"))
                       
                   let amt=0;
                   let food="";

                        
                        switch(item){
                        case 1 :
                            
                            
                              amt = 150;
                              food = "Pizza";
                             
                        break;
                        case 2 :
                            
                            
                            amt = 100;
                            food = "Burger";
                        break;
                        case 3 :
                            
                            
                              amt = 80;
                              food = "Sandwich";
                        break; 
                       default:
                              alert("Invalid choice!");
                              throw new Error("Invalid food choice");
                      } 

                       const quan = Number(prompt("Enter the quantity"));
                           if (isNaN(quan) || quan <= 0) {
                                  alert("Invalid quantity. Exiting...");
                        } else {
                                 const totalPromise = new Promise((resolve) => {
                                           setTimeout(() => {
                                          const total = amt * quan;
                                          resolve(total);
                                          }, 2000); 
                                                                                 });

                                alert("Calculating your total, please wait...");

                                totalPromise.then((total) => {
                                    alert(`You ordered ${quan} ${food}. Total= ₹${total}`);
                                                                                       });
                                                                                              }
                        
                      } 
                       else {
                           alert("Goodbye! See you next time")
                                           }
                                      
                                   
                                       
                                     
              

     
        
   } }catch (error) {
    console.error(error);
   
}
