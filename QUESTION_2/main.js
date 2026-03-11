const item = document.getElementById("item");
const list = document.getElementById("list");
const removedCount = document.body;

let totalRemovedItems = 0;
let countDisplay = null;

document.getElementById("add").addEventListener("click", addTask);
document.getElementById("remove").addEventListener("click", removeItem);

function addTask() {
  if (item.value === "") {
    alert("Enter a valid input");
  } else {
    let li = document.createElement("li");
    li.innerHTML = item.value;
    list.appendChild(li);
  }
  applyColors();
  item.value = "";
}

function removeItem() {
  //be able to gather item to remove and select them from the list
  const removeItems = item.value.trim().toLowerCase();
  const items = list.getElementsByTagName("li");
  let found = false;

  //loop thu items to ind match ,remove and update history
  for (let i = items.length - 1; i >= 0; i--) {
    if (items[i].innerText.toLowerCase() === removeItems) {
      let deletedItems = items[i].innerText;

      list.removeChild(items[i]);
      found = true;
      totalRemovedItems++;

      updateRemovalHistory(deletedItems);
      updateRemovalCount();
      applyColors();
      break; //1st match
    }
  }

  if (!found) {
    alert("that item is not in the list");
  }
  item.value = "";
}

//do color changes

function applyColors() {
  let listItems = list.getElementsByTagName("li");

  //picks a color dependinh on item opsistion
  for (let i = 0; i < listItems.length; i++) {
    if ((i + 1) % 2 === 0) {
      listItems[i].style.backgroundColor = "yellow";
    } else {
      listItems[i].style.backgroundColor = "white";
    }
  }
}
//ADD THE REMOVAL GREEN CNT AND DISPLAY IT
function updateRemovalCount() {
  if (!countDisplay) {
    countDisplay = document.createElement("p");
    countDisplay.style.color = "green";
    removedCount.appendChild(countDisplay);
  }
  countDisplay.textContent = "items removed: " + totalRemovedItems;
}

function updateRemovalHistory(removedWord) {
  // Add Removed Item
  const p = document.createElement("p");
  p.style.color = "red";
  p.style.fontWeight = "bold";
  p.textContent = removedWord;
  removedCount.appendChild(p);
}
