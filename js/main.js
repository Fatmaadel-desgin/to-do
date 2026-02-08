document.querySelectorAll('.bb').forEach(function(chang){
  chang.onclick = function (event){
    document.querySelector("#el").style.color=event.target.id
  }
});


///////////////////to do list///////////////////////////


document.querySelector("#form-valid").addEventListener("submit", function (event) {
    event.preventDefault();

    var works = document.querySelector("#works").value;
    var results = document.querySelector("#results");

    if (works === "") {
        alert("enter notes");
        return;
    }

    var myLi = document.createElement("li");
    myLi.style.display = "flex";
    myLi.style.justifyContent = "space-between";
    myLi.style.alignItems = "center";

    var text = document.createElement("li");
    text.innerText = works;

    var delBtn = document.createElement("button");
    delBtn.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;
    delBtn.style.border = "none";
    delBtn.style.background = "transparent";
    delBtn.style.cursor = "pointer";

    delBtn.addEventListener("click", function () {
        myLi.remove();
    });

    myLi.append(text);
    myLi.append(delBtn);
    results.append(myLi);

    document.querySelector("#works").value = "";
});



 




