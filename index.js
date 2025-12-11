const input = document.getElementById("primo");
const bottone = document.getElementById("sent");
const lista = document.getElementById("lista"); // selezionata una volta

bottone.addEventListener("click", function () {
  const testo = input.value.trim();
  if (testo === "") {
    alert("Inserisci qualcosa prima di inviare");
    return;
  }

  console.log("hai premuto invia ", testo);

  const nuovoli = document.createElement("li");
  nuovoli.textContent = testo; // usa la variabile pulita
  lista.appendChild(nuovoli); // aggiunge alla lista

  input.value = ""; // pulisco l'input
  input.focus(); // riporta il cursore sull'input

  //faccio il bottone con la X
  const X = document.createElement("button");
  X.textContent = "X";
  nuovoli.appendChild(X);
  X.style.marginLeft = "5px";
  //faccio l'evento....ci provo almeno ..spero
  X.addEventListener("click", function () {
    nuovoli.classList.toggle("barrato"); //sogno funzionaaa hahaha
  });
});
