(function () {
  var S = window.SITE;
  var mois = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var libelles = { libre: "Libre", option: "Option en cours", reserve: "Réservé" };

  function fmt(iso) {
    var p = iso.split("-");
    return parseInt(p[2], 10) + " " + mois[parseInt(p[1], 10) - 1];
  }
  function tarif(s) { if (s.statut === "reserve") return ""; return s.prix ? s.prix.toLocaleString("fr-FR") + " €" : "Tarif sur demande"; }
  function periode(s) { return "Du " + fmt(s.debut) + " au " + fmt(s.fin); }

  document.getElementById("annee").textContent = S.annee;

  // Semaines
  var grille = document.getElementById("semaines");
  var choix = document.getElementById("choix-semaine");
  choix.innerHTML = '<option value="">Choisir une semaine</option>';
  S.semaines.forEach(function (s) {
    var el = document.createElement(s.statut === "libre" ? "button" : "div");
    el.className = "semaine " + s.statut;
    el.innerHTML = '<div class="dates">' + periode(s) + '</div><div class="prix">' +
      tarif(s) + '</div><div class="etat">' + libelles[s.statut] + "</div>";
    if (s.statut === "libre") {
      el.type = "button";
      el.addEventListener("click", function () {
        choix.value = periode(s);
        document.getElementById("contact").scrollIntoView();
      });
      var o = document.createElement("option");
      o.textContent = periode(s) + (s.prix ? " – " + tarif(s) : "");
      o.value = periode(s);
      choix.appendChild(o);
    }
    grille.appendChild(el);
  });

  // Conditions
  var ul = document.getElementById("conditions");
  S.conditions.forEach(function (c) {
    var li = document.createElement("li"); li.textContent = c; ul.appendChild(li);
  });

  // Lien e-mail
  document.getElementById("lien-mail").href = "mailto:" + S.emailContact;

  // Formulaire : Formspree si configuré, sinon ouverture du logiciel de mail
  var form = document.getElementById("formulaire");
  var retour = document.getElementById("form-retour");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (S.formspreeId) {
      fetch("https://formspree.io/f/" + S.formspreeId, {
        method: "POST", body: d, headers: { Accept: "application/json" }
      }).then(function (r) {
        retour.hidden = false;
        retour.textContent = r.ok ? "Demande envoyée. Nous vous répondrons par e-mail."
          : "Échec de l'envoi. Écrivez-nous à " + S.emailContact;
        if (r.ok) form.reset();
      }).catch(function () {
        retour.hidden = false;
        retour.textContent = "Échec de l'envoi. Écrivez-nous à " + S.emailContact;
      });
    } else {
      var corps = "Nom : " + d.get("nom") + "\nE-mail : " + d.get("email") +
        "\nTéléphone : " + d.get("telephone") + "\nSemaine : " + d.get("semaine") +
        "\nVoyageurs : " + d.get("voyageurs") + "\n\n" + d.get("message");
      window.location.href = "mailto:" + S.emailContact +
        "?subject=" + encodeURIComponent("Demande de réservation – " + d.get("semaine")) +
        "&body=" + encodeURIComponent(corps);
    }
  });

  // Visionneuse photos
  var v = document.getElementById("visionneuse");
  document.getElementById("galerie-grille").addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") { v.querySelector("img").src = e.target.src; v.hidden = false; }
  });
  v.addEventListener("click", function () { v.hidden = true; });
})();
