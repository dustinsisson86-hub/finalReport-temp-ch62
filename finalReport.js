function convertToF() {
  let celsius = prompt("Enter Celsius temperature:");
  let fahrenheit = (celsius * 9/5) + 32;
  document.getElementById("result").innerText = celsius + "°C = " + fahrenheit.toFixed(1) + "°F";
}

function convertToC() {
  let fahrenheit = prompt("Enter Fahrenheit temperature:");
  let celsius = (fahrenheit - 32) * 5/9;
  document.getElementById("result").innerText = fahrenheit + "°F = " + celsius.toFixed(1) + "°C";
}
function generateTable() {
  let table = "<table><tr><th>Celsius</th><th>Fahrenheit</th></tr>";

  for (let c = 0; c <= 100; c += 10) {
    let f = (c * 9/5) + 32;
    table += "<tr><td>" + c + "</td><td>" + f.toFixed(1) + "</td></tr>";
  }

  table += "</table>";
  document.getElementById("tableContainer").innerHTML = table;
}
  tableHTML += `</tbody></table>`;
  document.getElementById("tableContainer").innerHTML = tableHTML;
