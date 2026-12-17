# Behavior Annotation System (BAS)

[English](../README.md) · [MIT License](../LICENSE)

## Panoramica

BAS consente di annotare intervalli comportamentali su video locali nel browser, senza inviare dati a un server.

## Uso

Aprire `bas.html`, scegliere lingua e video. Aggiungere un comportamento con nome e tasto univoco di un carattere. Durante la riproduzione usare il tasto o il pulsante per iniziare e terminare un intervallo. Arresto, spostamento temporale e fine del video chiudono gli intervalli aperti. Modificare nome, tasto e colore con `|` e riordinare le righe trascinandole. Fare clic sulla traccia vuota per spostarsi o selezionare un intervallo colorato per eliminarlo.

## Salvataggio

Il JSON completo contiene comportamenti e intervalli; il modello contiene le definizioni; il JSON della timeline contiene gli intervalli. Caricare il video originale prima di ripristinare stato o timeline. I modelli conservano intervalli e definizioni necessarie. Salvare prima di cambiare video. Il CSV esporta gli intervalli conclusi in secondi con tre decimali e BOM UTF-8. Un apostrofo protegge i campi interpretabili come formule. I codec dipendono dal browser.

[JSON / CSV reference & testing](../README.md#data-formats)
