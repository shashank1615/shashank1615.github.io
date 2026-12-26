// Loads Pyodide, which is Python made to run inside a web browser.
// It is only downloaded when a visitor presses Play or Run.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

function addScript(src, integrity) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    if (integrity) {
      // The browser refuses the file if it isn't exactly the expected one
      script.integrity = integrity;
      script.crossOrigin = "anonymous";
    }
    script.onload = resolve;
    script.onerror = () => reject(new Error("Could not load " + src));
    document.head.append(script);
  });
}

// Start Python and copy a project's .py files into it
async function startPython(files) {
  await addScript(
    PYODIDE + "pyodide.js",
    "sha384-0Tw0jFeRF+UzB1HbzjzDi5ZNMyMclQPHmYkEquv9V+lAj/rZBHxu1c35Uq28kDPo"
  );
  const python = await loadPyodide({ indexURL: PYODIDE });
  for (const [name, code] of Object.entries(files)) {
    python.FS.writeFile(name, code);
  }
  python.runPython("import sys, os; sys.path.insert(0, os.getcwd())");
  return python;
}
