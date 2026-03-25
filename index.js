let indice = 0;
function cadastro() {
    const opcoes = ['0-2 anos', '3-4 anos', '5+anos']
    const nomeGrupo = 'experiencia-' + indice;

    const novaTecnologia = document.getElementById('tecnologias')
    const anoExperiencia = document.getElementById('main')
    const tecnologia = document.createElement('input')
    const div = document.createElement('div')
    const botaoRemover = document.createElement('button')
    const botaoCadastro= document.createElement('button')
    botaoRemover.innerText = 'Remover'
    botaoCadastro.innerText = 'Cadastrar'

    const br = document.createElement('br')
    const label = document.createElement('label')
    

    div.id = 'tecnologia- ' + indice
    tecnologia.placeholder = 'Adicionar Tecnologia'
    label.innerText = 'Tecnologia: '
    tecnologia.type = 'text';

    div.appendChild(label)
    div.appendChild(tecnologia)
    div.appendChild(br)
       
    opcoes.forEach(element => {
        const br = document.createElement('br')
        div.appendChild(br)
        const radio = document.createElement('input')
        const labelRadio = document.createElement('label')
        labelRadio.innerText = element
        radio.value = element;
        radio.name = nomeGrupo;
        radio.type = 'radio'
        div.appendChild(radio)
        div.appendChild(labelRadio)
        
    });
    div.appendChild(document.createElement('br'));
    div.appendChild(botaoRemover)
    novaTecnologia.appendChild(div)
    div.appendChild(document.createElement('br'));
    div.appendChild(document.createElement('br'));
    indice++

   if (!document.getElementById('botao-finalizar')) {
        const botaoFinal = document.createElement('button');
        botaoFinal.id = 'botao-finalizar';
        botaoFinal.innerText = 'Finalizar Cadastro';
        
       
        const mainContainer = document.getElementById('main');
        mainContainer.appendChild(botaoFinal);

        
        botaoFinal.addEventListener('click', function() {
            const nomeDev =  document.getElementById('name').value;
            const listaTecnologias = document.querySelectorAll('#tecnologias > div')
           
            let mensagem = "Desenvolvedor: " + nomeDev + "\nTecnologias:\n";

            listaTecnologias.forEach(function(divDoBloco) {
                const nomeTec = divDoBloco.querySelector('input[type="text"]').value
                const anoExp = divDoBloco.querySelector('input[type="radio"]:checked')
                if (anoExp && nomeTec) {
                    
                     mensagem += "- " + nomeTec + ": " + anoExp.value + "\n";
                }
            

    });
    alert(mensagem)
        });
}
    botaoRemover.addEventListener('click', function() {
    novaTecnologia.removeChild(div);
});

    botaoCadastro.addEventListener('click', function() {
    const tecnologiaValue = tecnologia.value;

    const experienciaValue = div.querySelector(`input[name="${nomeGrupo}"]:checked`);
    if (tecnologiaValue && experienciaValue) {
        alert(`Tecnologia: ${tecnologiaValue}, Experiência: ${experienciaValue.nextSibling.textContent}`);
    } else {
        alert('Por favor, preencha a tecnologia e selecione a experiência.');
    }

});
}
const button = document.getElementById('button')
button.addEventListener('click', cadastro)
