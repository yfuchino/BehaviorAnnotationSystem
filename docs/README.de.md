# Behavior Annotation System (BAS)

[English](../README.md) · [MIT License](../LICENSE)

## Überblick

BAS dient zur Annotation von Verhaltensintervallen in lokalen Videos im Browser, ohne Daten an einen Server zu übertragen.

## Bedienung

Öffnen Sie `bas.html` und wählen Sie Sprache und Video. Fügen Sie ein Verhalten mit Namen und eindeutiger Ein-Zeichen-Taste hinzu. Starten und beenden Sie während der Wiedergabe ein Intervall per Taste oder Schaltfläche. Stopp, Positionswechsel und Videoende schließen offene Intervalle. Bearbeiten Sie Name, Taste und Farbe mit `|` und verschieben Sie Zeilen per Drag-and-drop. Klicken Sie auf die freie Zeitleiste zum Springen oder wählen Sie ein farbiges Intervall zum Löschen.

## Speichern

Das vollständige JSON enthält Verhalten und Intervalle, die Vorlage Definitionen und das Zeitleisten-JSON Intervalle. Laden Sie vor der Wiederherstellung das Originalvideo. Vorlagen erhalten Intervalle und benötigte Definitionen. Speichern Sie vor einem Videowechsel. CSV exportiert abgeschlossene Intervalle in Sekunden mit drei Dezimalstellen und UTF-8-BOM. Ein Apostroph schützt potenzielle Formelfelder. Die Codec-Unterstützung hängt vom Browser ab.

[JSON / CSV reference & testing](../README.md#data-formats)
