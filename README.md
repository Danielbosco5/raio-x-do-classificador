# Raio X do Classificador

Descubra quais classes o modelo confunde e veja precisão, recall e F1 por categoria.

[**Abrir demonstração**](https://danielbosco5.github.io/raio-x-do-classificador/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Use duas listas alinhadas. Cada posição contém o rótulo esperado e a previsão do modelo. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
F1 macro | 71,11%
Acurácia | 70%
Erros | 3

## Como funciona

O F1 por classe é duas vezes o número de acertos dividido pela soma do total real e previsto da classe. A média macro atribui o mesmo peso a cada rótulo, inclusive aos que aparecem em apenas uma das listas. Divisões por zero recebem valor zero.

A tabela mostra os destinos dos erros. A matriz completa, com linhas reais e colunas previstas, está no relatório JSON.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
