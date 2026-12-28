Pyodide 0.27.7: Python (3.12) for the browser. Not made by Model School.
Unchanged files from the official release: pyodide.js, pyodide.asm.js, pyodide.asm.wasm, python_stdlib.zip, and the packages (.whl and openblas .zip).
Source and licence (Mozilla Public License 2.0): https://github.com/pyodide/pyodide/tree/0.27.7
Python itself: Python Software Foundation License.

pyodide-lock.json is shortened to the packages that the lessons use (pandas, scikit-learn, SQLite and what they need).
Each has a SHA-256 fingerprint in that file; the browser refuses a package that doesn't match. The packages have their own open licences.
