
function runCode() {

    const code = document.getElementById("codeEditor").value;
    const consoleOutput = document.getElementById("consoleOutput");

    consoleOutput.innerHTML = "";
    const originalLog = console.log;
    console.log = function (...messages) {

        const output = messages.map(message => {

            if (typeof message === "object") {
                return JSON.stringify(message, null, 2);
            }

            return String(message);

        }).join(" ");

        consoleOutput.innerHTML +=
            `<div>${output}</div>`;

        originalLog.apply(console, messages);
    };


    try {
        new Function(code)();

    } catch (error) {

        consoleOutput.innerHTML +=
            `<div style="color:#ff6b6b;">
                ❌ Error: ${error.message}
            </div>`;

    }
    console.log = originalLog;
}


function clearConsole() {

    document.getElementById("consoleOutput").innerHTML =
        `<span class="console-message">
            Console cleared...
        </span>`;
}

function copyCode() {

    const code = document.getElementById("codeEditor").value;

    navigator.clipboard.writeText(code);

    alert("Code copied successfully!");
}
