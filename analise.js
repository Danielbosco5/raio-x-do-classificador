'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function analisar({real,previsto}) {
  exigir(lista(real,'Real',30000).every(texto) && lista(previsto,'Previsto',30000).every(texto)
    && real.length === previsto.length,'As listas precisam ter o mesmo comprimento e rótulos de texto.');
  const classes = [...new Set([...real,...previsto])];
  exigir(classes.length <= 100,'Use até 100 classes.');
  const indice = new Map(classes.map((nome,i) => [nome,i]));
  const matriz = classes.map(() => classes.map(() => 0));
  real.forEach((nome,i) => matriz[indice.get(nome)][indice.get(previsto[i])]++);
  let acertos = 0;
  const barras = [];
  const linhas = classes.map((nome,i) => {
    const corretos = matriz[i][i];
    acertos += corretos;
    const suporte = matriz[i].reduce((s,n) => s + n,0);
    const positivos = matriz.reduce((s,linha) => s + linha[i],0);
    const f1 = 2 * corretos / (suporte + positivos);
    barras.push([nome,f1,porcentagem(f1)]);
    const erros = matriz[i].flatMap((n,j) => i !== j && n > 0 ? [classes[j] + ' (' + n + ')'] : []);
    return [nome,suporte,porcentagem(corretos / (positivos || 1)),porcentagem(corretos / (suporte || 1)),porcentagem(f1),erros.join(', ') || '—'];
  });
  const macro = barras.reduce((s,barra) => s + barra[1],0) / classes.length;
  return {
    indicadores:[['F1 macro',porcentagem(macro)],['Acurácia',porcentagem(acertos / real.length)],['Erros',real.length - acertos]],
    barras:barras.slice(0,8),colunas:['Classe','Reais','Precisão','Recall','F1','Previstos como'],linhas,classes,matriz
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
