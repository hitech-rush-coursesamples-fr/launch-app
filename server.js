// Application de départ du module 6 : une page avec le texte de la version et un compteur de visites dans le volume /data.
// La route /crash termine le processus avec le code 1 — pour les expériences avec la politique de redémarrage (niveau 47).
const http = require("http");
const fs = require("fs");

const PORT = 3000;
const file = "/data/counter.txt";
const greeting = "Bonjour depuis Release Day !";

function readCount() {
  if (!fs.existsSync(file)) {
    return 0;
  }
  return Number(fs.readFileSync(file, "utf8")) || 0;
}

// Sans droit d'écriture sur le volume, l'application n'a aucune raison de tourner : on sort avec le code 1, la politique de redémarrage la relancera
try {
  fs.writeFileSync(file, String(readCount()));
} catch (err) {
  console.log("Impossible d'écrire le compteur : " + err.code + " " + file);
  process.exit(1);
}

http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (req.url === "/crash") {
    console.log("Route /crash : le processus se termine avec le code 1");
    res.end("Plantage sur demande\n");
    setTimeout(() => process.exit(1), 50);
    return;
  }
  const count = readCount() + 1;
  fs.writeFileSync(file, String(count));
  res.end(greeting + " Visites : " + count + "\n");
}).listen(PORT, () => {
  console.log("L'application écoute sur le port " + PORT);
});
