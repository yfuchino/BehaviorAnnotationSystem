# Behavior Annotation System (BAS)

[English](../README.md) · [MIT License](../LICENSE)

## Présentation

BAS permet d’annoter des intervalles comportementaux sur une vidéo locale dans le navigateur, sans envoyer les données à un serveur.

## Utilisation

Ouvrez `bas.html`, choisissez la langue et la vidéo. Ajoutez un comportement avec un nom et une touche unique d’un caractère. Pendant la lecture, utilisez cette touche ou le bouton pour commencer et terminer un intervalle. L’arrêt, le déplacement temporel et la fin de la vidéo ferment les intervalles ouverts. Modifiez le nom, la touche et la couleur avec `|` ; réordonnez les lignes par glisser-déposer. Cliquez sur la piste vide pour vous déplacer ou sélectionnez un intervalle coloré pour le supprimer.

## Enregistrement

Le JSON complet contient les comportements et intervalles ; le modèle contient les définitions ; le JSON de la piste contient les intervalles. Chargez la vidéo originale avant de restaurer l’état ou la piste. Les modèles conservent les intervalles et les définitions nécessaires. Sauvegardez avant de changer de vidéo. Le CSV contient les intervalles terminés, en secondes à trois décimales, avec BOM UTF-8. Une apostrophe protège les champs pouvant être interprétés comme des formules. Les codecs disponibles dépendent du navigateur.

[JSON / CSV reference & testing](../README.md#data-formats)
