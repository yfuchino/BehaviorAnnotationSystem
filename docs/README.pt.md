# Behavior Annotation System (BAS)

[English](../README.md) · [MIT License](../LICENSE)

## Visão geral

BAS permite anotar intervalos comportamentais em vídeos locais no navegador, sem enviar dados a um servidor.

## Utilização

Abra `bas.html`, escolha o idioma e o vídeo. Adicione um comportamento com nome e tecla única de um carácter. Durante a reprodução, use a tecla ou o botão para iniciar e terminar um intervalo. Parar, mudar a posição ou chegar ao fim fecha os intervalos abertos. Edite nome, tecla e cor com `|` e arraste as linhas para reordenar. Clique na faixa vazia para mudar a posição ou selecione um intervalo colorido para o eliminar.

## Guardar

O JSON completo contém comportamentos e intervalos; o modelo contém definições; o JSON da linha temporal contém intervalos. Carregue o vídeo original antes de restaurar o estado ou a linha temporal. Os modelos preservam intervalos e definições necessárias. Guarde antes de mudar de vídeo. O CSV exporta intervalos concluídos em segundos com três casas decimais e BOM UTF-8. Um apóstrofo protege campos interpretáveis como fórmulas. Os codecs dependem do navegador.

[JSON / CSV reference & testing](../README.md#data-formats)
