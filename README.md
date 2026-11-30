![Página inicial do gymTECH](./public/assets/imgs/hero.webp)

# 💪 gymTECH — Projeto Individual

> Projeto acadêmico desenvolvido no 1º semestre de Análise e Desenvolvimento de Sistemas na SPTech.

## Sobre o projeto

O **gymTECH** é uma aplicação web para praticantes de musculação
registrarem seus treinos e acompanharem sua evolução.

O projeto combina meu interesse por **academia, anime e tecnologia**.
Sua identidade visual traz a ideia de evolução de um protagonista:
cada treino representa mais um passo na construção dos resultados.

Na aplicação, o usuário pode registrar exercícios e séries, acompanhar 
sua frequência mensal e visualizar o volume semanal de treino por grupo 
muscular. Essas informações ajudam a analisar a distribuição do treino 
e apoiam decisões sobre manter ou ajustar a quantidade de séries de cada exercício.

## 🎯 Objetivo

Aplicar os conhecimentos adquiridos durante o primeiro semestre,
integrando-os em um projeto com significado pessoal sobre um tema da minha escolha.


## ✨ Funcionalidades

| Recurso | Descrição |
|---------|-----------|
| Cadastro e login | Acesso à área do usuário. |
| Registro de treinos | Registro dos dias de treino, exercícios e quantidade de séries. |
| Frequência mensal | Visualização dos dias treinados para acompanhar a constância. |
| Volume semanal | Visualização das séries realizadas por grupo muscular. |

## 🛠️ Tecnologias

- **Front-end:** HTML, CSS e JavaScript
- **Back-end:** Node.js
- **Banco de dados:** MySQL
- **Gráficos do painel:** Chart.js

## Dados do painel

Os exercícios ficam em `workout_note`. A view `monthlyFrequency` conta os dias
distintos de treino por usuário, ano e mês, usando a data atual do MySQL.
O KPI mensal consulta essa view pela API; calendário, volume e sequência
continuam sendo calculados a partir dos exercícios.


## 🚀 Como utilizar o site

Com o Node.js instalado e o banco MySQL configurado, abra o terminal na pasta
do projeto e siga os passos:

1. Instale as dependências:

   ```bash
   npm i
   ```

2. Inicie o servidor:

   ```bash
   npm start
   ```

3. Abra no navegador o endereço exibido no terminal. Cadastre-se, faça login e
   registre seus exercícios em **Meus treinos** para acompanhar os indicadores
   no **Painel**.

