const canvas = document.getElementById("canvas");
const cover = document.getElementById("cover");
const statusText = document.getElementById("status");
const playButton = document.getElementById("play");
let python;

// ---------- Start the game ----------
async function prepare() {
  const py = await startPython(asteroidsCode);
  await py.loadPackage("pygame-ce");
  py.canvas.setCanvas2D(canvas);

  // Lets the game wait for the browser to draw each frame
  py.registerJsModule("web", {
    next_frame: () => new Promise((resolve) => requestAnimationFrame(resolve)),
  });

  // Pygame should only listen to keys while the game itself is selected
  py.runPython(`
import os
os.environ["SDL_EMSCRIPTEN_KEYBOARD_ELEMENT"] = "#canvas"
import main

async def play():
    try:
        await main.main()
    except SystemExit:
        pass  # the game calls sys.exit() when the ship is hit
`);
  return py;
}

playButton.addEventListener("click", async () => {
  playButton.disabled = true;
  try {
    if (!python) {
      statusText.textContent = "Loading the game...";
      python = await prepare();
    }
    cover.hidden = true;
    canvas.focus();
    await python.runPythonAsync("await play()");
    statusText.textContent = "Game over!";
    playButton.textContent = "Play again";
  } catch (error) {
    console.error(error);
    statusText.textContent = "The game couldn't start. Check your internet connection, reload the page and try again.";
  }
  releaseKeys();
  cover.hidden = false;
  playButton.disabled = false;
  // A short wait, so holding Space to shoot doesn't press the button
  setTimeout(() => playButton.focus({ preventScroll: true }), 600);
});

// ---------- Touch buttons and arrow keys press W, A, S, D and Space ----------
const keyInfo = {
  KeyW: ["w", 87],
  KeyA: ["a", 65],
  KeyS: ["s", 83],
  KeyD: ["d", 68],
  Space: [" ", 32],
};
const arrows = { ArrowUp: "KeyW", ArrowLeft: "KeyA", ArrowDown: "KeyS", ArrowRight: "KeyD" };

function sendKey(type, code) {
  const [key, keyCode] = keyInfo[code];
  canvas.dispatchEvent(new KeyboardEvent(type, { key, code, keyCode, which: keyCode, bubbles: true, cancelable: true }));
}

function releaseKeys() {
  Object.keys(keyInfo).forEach((code) => sendKey("keyup", code));
}

for (const type of ["keydown", "keyup"]) {
  canvas.addEventListener(type, (event) => {
    if (event.key === "Tab") {
      event.stopImmediatePropagation(); // Tab still moves to the next link
    } else if (arrows[event.code]) {
      event.preventDefault();
      event.stopImmediatePropagation();
      sendKey(type, arrows[event.code]);
    }
  }, true);
}

canvas.addEventListener("blur", releaseKeys);

document.querySelectorAll("[data-key]").forEach((button) => {
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    sendKey("keydown", button.dataset.key);
  });
  for (const type of ["pointerup", "pointercancel", "pointerleave"]) {
    button.addEventListener(type, () => sendKey("keyup", button.dataset.key));
  }
  button.addEventListener("contextmenu", (event) => event.preventDefault());
});
