interface Item {
    id: string;
    nome: string;
}
/* Variáveis globais para manipulação do DOM */

const formularioItem = document.getElementById('formItem') as HTMLFormElement;
const inputItem = document.getElementById('item') as HTMLInputElement;
const listaItens = document.getElementById('itensList') as HTMLUListElement;

//Carregando itens do localStorage

const carregarItens = (): Item[] => { 
    const itens = localStorage.getItem('itens'); //pega os itens do localStorage
    return itens ? JSON.parse(itens) : []; //se existir, converte de volta para array, se não, retorna array vazio
}

//Salvando itens no localStorage

const salvarItens = (itens: Item[]): void => {
    localStorage.setItem('itens', JSON.stringify(itens));//converte o array para string e salva no localStorage
}

//Adicionando item na lista

const adicionarItem = (nome: string) => {
    const itens = carregarItens();//carrega os itens atuais

    const novoItem: Item = { //cria um novo item
        id: Date.now().toString(), //Gera um ID único baseado no timestamp atual
        nome
    }

    itens.push(novoItem);//adiciona o novo item ao array
    salvarItens(itens);//salva o array atualizado no localStorage
}

//Remover itens duplicados pelo ID
const removerItem = (id: string) => {
    const itens = carregarItens();
    const itensAtualizados = itens.filter(itens => itens.id !== id);
    salvarItens(itensAtualizados);
}

//Editando um item pelo ID
const editarItem = (id: string, novoNome: string) =>{
    const itens = carregarItens();
    const item = itens.find(item => item.id === id);
    if(item){
        item.nome = novoNome;
        salvarItens(itens);
    }
}

//Renderizando a lista de itens
const renderizarItens = () => {
    const itens = carregarItens();

    //Limpa a lista visual atual para não duplicar itens.
    listaItens.innerHTML = '';

    //Para cada item na lista cria um elemento HTML
    itens.forEach(item =>{
        const listItem = document.createElement('li');
        listItem.className ='list-group-item'; //aplica estilo CSS
        listItem.textContent = item.nome; //define o texto visível
        listaItens.appendChild(listItem); //add o item à lista na página

        //Adiciona interatividade de edição
        listItem.addEventListener('dblclick', () => {
            const novoNome = prompt('Editar item:', item.nome);
            if(novoNome!== null){
                editarItem(item.id, novoNome); //chama a função de editar
            }
            renderizarItens(); //Re-desenha a lista para mostrar a alteração
        });

    });
};

// Inicializando a aplicação
formularioItem.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = inputItem.value.trim();
    if (nome) {
        adicionarItem(nome);
        inputItem.value = '';
        renderizarItens();
    }
});

// Renderizando itens ao carregar a página
renderizarItens();

