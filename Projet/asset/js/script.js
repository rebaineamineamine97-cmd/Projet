let publier = document.querySelector('.bouton');
let name = document.querySelector('#username');
let commentaire = document.querySelector('#comment-text');
let errorBox = document.querySelector('.errorName-box');
let avis = document.querySelector('.avis');

publier.addEventListener('click', function(ev) {
    ev.preventDefault();

    let nomclient = name.value;
    let textcomt = commentaire.value;

    if (nomclient === "" || textcomt === "") {
        errorBox.innerText = " Le nom doit contenir au moins 2 caracteres";
        return;
    } else {
        errorBox.innerText = "";
    }

    let monnom = document.createElement('P');
    monnom.innerText = nomclient;

    let moncommentaire = document.createElement('small');
    moncommentaire.innerText = textcomt;

    let supprimer = document.createElement('input');
    supprimer.type = 'button';
    supprimer.value = 'Supprimer';
    supprimer.classList.add('delete');

    supprimer.addEventListener('click', function() {
        monnom.remove();
        moncommentaire.remove();
        supprimer.remove();
    });

    avis.appendChild(monnom);
    avis.appendChild(moncommentaire);
    avis.appendChild(supprimer);
         avis = document.querySelectorAll('.avis')[document.querySelectorAll('.delete').length]

    name.value = "";
    commentaire.value = "";
});
 