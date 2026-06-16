let increasebtn = document.getElementById('increase');
let decrease = document.getElementById('decrease')
let save=document.getElementById('save');
let countel = document.getElementById('count-el')
let display= document.getElementById('display');
let cont = document.getElementById('container')
let count =0;

increasebtn.addEventListener('click', function() {
        count++;
      countel.textContent=count
});
decrease.addEventListener('click',function() {
        count--;
        countel.innerText=count
});
save.addEventListener('click',function() {
        display.innerText+=' '+count+' - ';
       count=0; 
});
