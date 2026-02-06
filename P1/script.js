let iStatus = document.querySelector("h5");

let btn = document.querySelector("#add");

let flag = 0;

btn.addEventListener("click", () => {
  if ((flag == 0)) {
    iStatus.innerHTML = "Friends";

    btn.innerHTML = "Remove Friend";
    iStatus.style.color = "green";
    iStatus.style.fontStyle = "bold"
    flag = 1
  } else {
    iStatus.innerHTML = "Stranger";

    btn.innerHTML = "Add Friend";
    iStatus.style.color = "brown";
    flag = 0
  }
});
