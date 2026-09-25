let score={
        wins:0,
        losses:0,
        ties:0
      };
      up();
      function up(){
      document.querySelector('.score').innerHTML=`Wins:${score.wins},Losses:${score.losses},Tie:${score.ties}`;
      }
      function playgame(player){
      comguess=pCG();
       result='';
       if(player ==='rock1'){
   if(comguess==='rock1'){
     result='Tie';
   }else if(comguess==='Paper'){
    result='you lose.computer win';
   }
   else if(comguess==='Scissors')
   {
    result='you win.computer lose';
   }
   
      }
    else if(player==='Paper'){
         if(comguess==='rock1'){
     result='you win.computer lose';
   }else if(comguess==='Paper'){
    result='Tie';
   }
   else if(comguess==='Scissors')
   {
    result='you lose.computer win';
   }}
   
      else if(player==='Scissors'){
         if(comguess==='rock1'){
     result='you lose.computer win';
    
   }else if(comguess==='Paper'){
    result='you win.computer lose';
   }
   else if(comguess==='Scissors')
   {
    result='Tie';
   }}
   if (result==='you win.computer lose'){
    score.wins += 1;
   }
   else if(result==='you lose.computer win'){
    score.losses +=1;
   }
   else if(result==='Tie'){
    score.ties +=1;
   }
   document.querySelector('.result').innerHTML=result;
   document.querySelector('.moves').innerHTML=`You <img src="${player}-emoji.png"> <img src="${comguess}-emoji.png">Computer`;
   up();
   
  
      }
    
      
      let comguess='';
    function pCG(){
    const random=Math.random();
   
    
   if (random >=0 && random <=1/3){
    comguess='rock1';
   }else if(random >=1/3 && random <=2/3){
    comguess='Paper';
   }else if(random >=2/3 && random <=1){
    comguess='Scissors';
   }
   return comguess;
       }