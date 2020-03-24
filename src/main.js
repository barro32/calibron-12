const board = document.querySelector('svg').getAttribute('viewBox')
const BOARD_WIDTH = board.split(' ')[2]
const BOARD_HEIGHT = board.split(' ')[3]
const rects = document.querySelectorAll('rect')
let selected
let index = 0
selectRect(rects[index])

document.addEventListener('keydown', handleKeypress)
document.addEventListener('touchstart', handleTouchStart)   
document.addEventListener('touchmove', handleTouchMove)
rects.forEach(r => r.addEventListener('click', () => selectRect(r)))

function selectRect(rect) {
  rects.forEach(r => {
    r.id = ''
    r.style.fill = ''
  })
  selected = rect
  selected.id = 'selected'
  selected.style.fill = 'lightblue'
}

const right = () => {
  const x = Number(selected.getAttribute('x'))
  const width = Number(selected.getAttribute('width'))
  if (x + width < BOARD_WIDTH) selected.setAttribute('x', x + 1)
}
const left = () => {
  const x = Number(selected.getAttribute('x'))
  if (x > 0) selected.setAttribute('x', x - 1)
}
const up = () => {
  const y = Number(selected.getAttribute('y'))
  if (y > 0) selected.setAttribute('y', y - 1)
}
const down = () => {
  const y = Number(selected.getAttribute('y'))
  const height = Number(selected.getAttribute('height'))
  if (y + height < BOARD_HEIGHT) selected.setAttribute('y', y + 1)
}
const rotate = () => {
  const x = Number(selected.getAttribute('x'))
  const y = Number(selected.getAttribute('y'))
  const width = Number(selected.getAttribute('width'))
  const height = Number(selected.getAttribute('height'))
  selected.setAttribute('width', height)
  selected.setAttribute('height', width)
  if (x + height > BOARD_WIDTH) selected.setAttribute('x', BOARD_WIDTH - height)
  if (y + width > BOARD_HEIGHT) selected.setAttribute('y', BOARD_HEIGHT - width)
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

function handleKeypress(e) {
  e.preventDefault()
  switch (e.code) {
    case 'ArrowRight':
      right()
      break
    case 'ArrowLeft':
      left()
      break
    case 'ArrowUp':
      up()
      break
    case 'ArrowDown':
      down()
      break
    case 'Space':
      rotate()
      break
    case 'Enter':
      next()
      break
    case 'ShiftRight' || 'ShiftLeft':
      prev()
      break
  }
}

let xStart
let yStart

function handleTouchStart(e) {
  xStart = e.touches[0].clientX                                      
  yStart = e.touches[0].clientY                                      
}                                                

function handleTouchMove(e) {
  const xEnd = e.touches[0].clientX                                    
  const yEnd = e.touches[0].clientY

  const xDiff = xStart - xEnd
  const yDiff = yStart - yEnd

  if (Math.abs(xDiff) > Math.abs(yDiff)) {
    if (xDiff > 0) {
      right()
    } else {
      left()
    }                       
  } else {
    if (yDiff > 0) {
      up()
    } else { 
      down()
    }                                                                 
  }
  xStart = null
  yStart = null                                             
}
