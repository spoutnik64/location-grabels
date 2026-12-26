/* =====================================================================
   FICHIER À MODIFIER POUR METTRE À JOUR LE SITE
   - Tarifs, disponibilités, e-mail de contact, formulaire.
   - Statut possible : "libre", "option", "reserve"
   - Prix en euros, ou null pour afficher « Tarif sur demande ».
   ===================================================================== */
window.SITE = {
  annee: 2027,

  // Adresse qui reçoit les demandes de réservation
  emailContact: "ojolidon@gmail.com",

  // Identifiant Formspree (ex. "xyzabcd"), laisser "" pour utiliser un simple e-mail
  formspreeId: "",

  // Semaines du dimanche au dimanche. Prix = total des 7 nuits. Dispo : 4 juillet au 31 août 2027.
  semaines: [
    { debut: "2027-07-04", fin: "2027-07-11", prix: 2265, statut: "libre" },
    { debut: "2027-07-11", fin: "2027-07-18", prix: 2435, statut: "libre" },
    { debut: "2027-07-18", fin: "2027-07-25", prix: 2555, statut: "libre" },
    { debut: "2027-07-25", fin: "2027-08-01", prix: 2565, statut: "libre" },
    { debut: "2027-08-01", fin: "2027-08-08", prix: null, statut: "reserve" },
    { debut: "2027-08-08", fin: "2027-08-15", prix: null, statut: "reserve" },
    { debut: "2027-08-15", fin: "2027-08-22", prix: 2535, statut: "libre" },
    { debut: "2027-08-22", fin: "2027-08-29", prix: 2390, statut: "libre" }
  ],

  // Conditions affichées sous le calendrier
  conditions: [
    "Location à la semaine, du dimanche au dimanche. Les nuits du 29 au 31 août sont possibles sur demande, à 320 € la nuit.",
    "Acompte, caution et horaires d'arrivée et de départ communiqués sur demande."
  ]
};
