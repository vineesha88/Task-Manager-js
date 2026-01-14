/*let text=document.getElementById("text");
let btn=document.getElementById("btn");
btn.addEventListener("click",function(){
    if(text.style.display==="none"){
        text.style.display="block";
        btn.innerText="hide";
    }
    else{
         text.style.display="none";
        btn.innerText="show";
    }
})*/
let input = document.getElementById("addtask");
let btn1 = document.getElementById("btn1");
let tasksDiv = document.getElementById("tasks");

let arr=[];
function render() {
  tasksDiv.innerHTML = "";

  arr.forEach(function(item, index) {
    tasksDiv.innerHTML += item +
      ` <button onclick="del(${index})">Delete</button><br>`;
  });
}
btn1.addEventListener("click", function() {
  arr.push(input.value);
  render();
  input.value = "";
});

function del(i) {
  arr.splice(i, 1);
  render();
}



