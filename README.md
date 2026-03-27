<h1 align="center">✈️ Gerador de Roteiro de Viagem</h1>

<p align="center">
  <strong>Planejamento de viagens personalizado com inteligência artificial — integrado à API Gemini do Google.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Concluído-brightgreen?style=flat" />
  <img src="https://img.shields.io/badge/Gemini-API-4285F4?style=flat&logo=google&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white" />
</p>

---

## 📌 Sobre o Projeto

O **Gerador de Roteiro de Viagem** é uma aplicação web que utiliza a **API Gemini do Google** para criar roteiros de viagem personalizados com base nas preferências do usuário. Basta informar o destino, a duração da viagem e o tipo de experiência desejada — e a IA gera um roteiro detalhado em segundos.

O projeto foi desenvolvido com foco em simplicidade, usabilidade e integração prática com IA generativa.

---

## ✨ Funcionalidades

- 🌍 Geração de roteiros para qualquer destino do mundo
- 📅 Personalização por número de dias
- 🎯 Preferências de viagem (cultural, gastronômico, aventura, relaxamento etc.)
- 🤖 Respostas geradas em tempo real pela **Gemini API**
- 📱 Interface responsiva — funciona em celular e desktop

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Função |
|---|---|
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e responsividade |
| JavaScript | Lógica da aplicação e consumo da API |
| Gemini API (Google) | Geração de roteiros com IA |

---

## 🗂️ Estrutura do Projeto

```
GERADOR-DE-ROTEIRO-DE-VIAGEM/
├── index.html      # Interface principal da aplicação
├── estilo.css      # Estilos e responsividade
└── script.js       # Lógica de integração com a Gemini API
```

---

## ▶️ Como Executar

Este projeto é 100% frontend — não precisa de servidor ou instalação de dependências.

**1.** Clone o repositório:
```bash
git clone https://github.com/dev-landim/GERADOR-DE-ROTEIRO-DE-VIAGEM.git
```

**2.** Obtenha sua chave de API:
- Acesse [aistudio.google.com](https://aistudio.google.com)
- Crie uma conta gratuita e gere sua **API Key do Gemini**

**3.** Configure a chave no projeto:
- Abra o arquivo `script.js`
- Localize a variável da API Key e substitua pelo seu valor:
```javascript
const API_KEY = "SUA_CHAVE_AQUI";
```

**4.** Abra o arquivo `index.html` diretamente no navegador — pronto!

---

## 💡 Aprendizados

Este projeto foi desenvolvido para praticar:

- Consumo de APIs de IA generativa (Gemini)
- Manipulação do DOM com JavaScript puro
- Construção de prompts eficientes para geração de conteúdo
- Design de interfaces limpas e responsivas com CSS

---
