const textBox = document.getElementById("text");
const runButton = document.getElementById("run");
const statusText = document.getElementById("status");
const output = document.getElementById("output");
let python;

// Saves the text as book.txt, then runs main.py the way a terminal would
const runner = `
import contextlib, io, runpy, sys

def run_bookbot(text):
    with open("book.txt", "w") as f:
        f.write(text)
    sys.argv = ["main.py", "book.txt"]
    printed = io.StringIO()
    with contextlib.redirect_stdout(printed):
        runpy.run_path("main.py")
    return printed.getvalue()
`;

runButton.addEventListener("click", async () => {
  if (!textBox.value.trim()) {
    statusText.textContent = "Add some text first.";
    textBox.focus();
    return;
  }
  runButton.disabled = true;
  statusText.textContent = python ? "Counting..." : "Loading Python...";
  try {
    if (!python) {
      const py = await startPython(bookbotCode);
      py.runPython(runner);
      python = py;
    }
    output.textContent = python.globals.get("run_bookbot")(textBox.value);
    output.hidden = false;
    output.scrollTop = 0;
    statusText.textContent = "Done! Here is what BookBot found:";
  } catch (error) {
    console.error(error);
    statusText.textContent = "BookBot couldn't run. Check your internet connection, reload the page and try again.";
  }
  runButton.disabled = false;
});

document.getElementById("sample").addEventListener("click", async () => {
  try {
    if (!window.frankenstein) await addScript("demos/frankenstein.js");
    textBox.value = window.frankenstein;
    statusText.textContent = "Frankenstein is ready. Press Run BookBot.";
  } catch (error) {
    statusText.textContent = "The sample book couldn't be loaded.";
  }
});

document.getElementById("file").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  textBox.value = await file.text();
  statusText.textContent = file.name + " is ready. Press Run BookBot.";
  event.target.value = "";
});
