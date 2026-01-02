let h1 = document.querySelector("h1");
h1.addEventListener('click',function(){
      console.log("Hello Soumanka");
})

function hero(){
    console.log("I am Hero");
}
h1.addEventListener("click",hero)