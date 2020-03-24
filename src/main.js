const board = document.querySelector("svg").getAttribute("viewBox")
const boardWidth = board.split(" ")[2]
const boardHeight = board.split(" ")[3]
const rects = document.querySelectorAll("rect")
let selected
let index = 0
selectRect(rects[index])

document.addEventListener("keydown", handleKeypress)
rects.forEach(r => r.addEventListener("click", () => selectRect(r)))

function selectRect(rect) {
  rects.forEach(r => {
    r.id = ""
    r.style.fill = ""
  })
  selected = rect
  selected.id = "selected"
  selected.style.fill = "lightblue"
}

function handleKeypress(e) {
  e.preventDefault()
  const x = Number(selected.getAttribute("x"))
  const y = Number(selected.getAttribute("y"))
  const width = Number(selected.getAttribute("width"))
  const height = Number(selected.getAttribute("height"))

  const right = () => (x + width < boardWidth) && selected.setAttribute("x", x + 1)
  const left = () => (y > 0) && selected.setAttribute("y", y - 1)
  const up = () => (y > 0) && selected.setAttribute("y", y - 1)
  const down = () => (y + height < boardHeight) && selected.setAttribute("y", y + 1)
  const rotate = () => {
    selected.setAttribute("width", height)
    selected.setAttribute("height", width)
    if(x + height > boardWidth) selected.setAttribute('x', boardWidth - height)
    if(y + width > boardHeight) selected.setAttribute('y', boardHeight - width)
  }
  const next = () => {
    index = index + 1
    if (index >= rects.length) index = 0
    selectRect(rects[index])
  }
  const prev = () => {
    index = index - 1
    if (index < 0) index = rects.length - 1
    selectRect(rects[index])
  }

  switch (e.code) {
    case "ArrowRight":
      right()
      break
    case "ArrowLeft":
      left()
      break
    case "ArrowUp":
      up()
      break
    case "ArrowDown":
      down()
      break
    case "Space":
      rotate()
      break
    case "Enter":
      next()
      break
    case "ShiftRight" || "ShiftLeft":
      prev()
      break
  }
}
