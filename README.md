# Classificador de Nível de Herói 🦸‍♂️🦸‍♀️

Este é um projeto simples em JavaScript que classifica o nível de diferentes heróis baseando-se na quantidade de experiência (XP) que eles possuem. Foi desenvolvido para praticar conceitos fundamentais de programação, como variáveis, operadores, laços de repetição e estruturas de decisão.

## 🛠️ Tecnologias Utilizadas

- **JavaScript**
- **Node.js**

## 📂 Estrutura dos Arquivos

- **`index.js`**: Arquivo principal de execução. Contém a base de dados (lista de heróis com seus XPs) e o laço de repetição (`for`) que processa cada um.
- **`nivelDoJogador.js`**: Módulo que exporta a função responsável pela lógica de classificação e impressão dos dados no console.

## 🧠 Regras de Classificação

O sistema avalia a quantidade de XP do herói e retorna seu respectivo nível, seguindo os critérios abaixo:

- XP menor do que 1.000 = **Ferro**
- XP entre 1.001 e 2.000 = **Bronze**
- XP entre 2.001 e 5.000 = **Prata**
- XP entre 5.001 e 7.000 = **Ouro**
- XP entre 7.001 e 8.000 = **Platina**
- XP entre 8.001 e 9.000 = **Ascendente**
- XP entre 9.001 e 10.000 = **Imortal**
- XP maior ou igual a 10.001 = **Radiante**

## 🚀 Como Executar o Projeto

1. Certifique-se de ter o [Node.js](https://nodejs.org/) instalado no seu computador.
2. Faça o clone deste repositório ou baixe os arquivos.
3. Abra o terminal (ou prompt de comando) e navegue até a pasta onde os arquivos estão salvos.
4. Execute o seguinte comando:

```

bash
node index.js
```
