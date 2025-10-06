const form = document.getElementById('roteiro-form')
const destinoInput = document.getElementById('destino')
const diasInput = document.getElementById('dias')
const interessesInput = document.getElementById('interesses')
const generatebtn = document.getElementById('generate-btn')
const loader = document.getElementById('loader')
const resultadoDiv = document.getElementById('resultado')

const API_KEY = 'AIzaSyBlwAJS-WnA9v_IhAWVcypxJTI5eflEEM0'
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;''

async function gerarRoteiro(destino, dias, interesses) {

    loader.classList.remove('hidden')
    resultadoDiv.classList.add('hidden')
    generatebtn.disabled = true
    generatebtn.textContent = 'Gerando...'

   const prompt = `
        Aja como um especialista em viagens. Crie um roteiro de viagem detalhado e criativo para o seguinte destino:

        - **Destino:** ${destino}
        - **Duração:** ${dias} dias
        - **Principais Interesses:** ${interesses}

        O roteiro deve ser organizado dia a dia. Para cada dia, sugira atividades para manhã, tarde e noite. 
        Inclua sugestões de restaurantes ou pratos típicos. Dê dicas úteis sobre transporte local e costumes.
        Formate a resposta usando Markdown para melhor legibilidade (títulos, listas, negrito).
        Comece com um parágrafo introdutório cativante sobre o destino.
    `;
    
try {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 
            'contet-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [{
                 parts:[{
                    text: prompt
                 }]
           
        }]
    })
})

    if (!response.ok) {
        throw new Error(`Erro na API: ${response.statusText}`)
    } 

    const data = await response.json()
    const roteiro = data.candidates[0].content.parts[0].text

    resultadoDiv.innerHTML = ''
    const paragrafo = document.createElement('p')
    paragrafo.innerHTML = roteiro
    resultadoDiv.appendChild(paragrafo)


} catch (error){
    console.error('Erro ao gerar roteiro:', error)
    resultadoDiv.innerHTML = '<p> Ocorreu um erro ao gerar o roteiro. Por favor, tente novamente.</p>'
    }
}
    form.addEventListener('submit', (event) => {        
    event.preventDefault() // anula o comportamento padrão do form (recarregar a página e perder os dados)

    if(API_KEY === ''){
        alert('Por favor, insira sua chave de API do Google Generative AI no código.')
        return;
    }
    gerarRoteiro(destinoInput.value, diasInput.value, interessesInput.value)
})    