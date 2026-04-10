let currentPath = window.api.getHome() 

const listElement = document.getElementById("fileList")
const pathDisplay = document.getElementById("currentPath")
const contentDisplay = document.getElementById("content")

async function loadDir(targetPath) {
  const items = await window.api.readDir(targetPath)

  if (items.error) {
    alert(items.error)
    return
  }

  currentPath = targetPath;
  pathDisplay.innerText = currentPath; 
  listElement.innerHTML = ""

  items.forEach((item) => {
    const li = document.createElement("li")

    li.innerText = item.name;
    li.className = item.isDirectory ? "folder" : "file"

    li.onclick = () => {
      if (item.isDirectory) {
        loadDir(item.path)
      } else {
        viewFile(item.path)
      }
    };
    listElement.appendChild(li)
  })
}

async function viewFile(path) {
  const content = await window.api.readFile(path)
  contentDisplay.innerText = content
}


document.getElementById("backBtn").onclick = () => {
  const parts = currentPath.split(/[\\\/]/)
  if (parts.length > 1) {
    parts.pop()
    const parentPath = parts.join("/") || "/"
    loadDir(parentPath)
  }
};


loadDir(currentPath)
