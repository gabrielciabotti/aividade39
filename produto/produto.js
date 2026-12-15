const containerListagem = document.getElementById('container-listagem');
const filtrosContainer = document.getElementById('filtros-categorias');
const inputBusca = document.getElementById('busca-produto');
const selectOrdenacao = document.getElementById('ordenar-produtos');
const contadorProdutos = document.getElementById('contador-produtos');

const paramsUrl = new URLSearchParams(window.location.search);
let categoriaSelecionada = paramsUrl.get('categoria') || 'todas';
let termoBusca = '';
let ordenacaoAtual = 'relevancia';

function renderizarBotoesCategoria() {
    const botoes = [
        { id: 'todas', nome: 'Todos os produtos', icone: 'bi-grid' },
        ...categoriasCatalogo
    ];

    filtrosContainer.innerHTML = botoes.map((cat) => `
        <button type="button"
                class="filtro_pill ${categoriaSelecionada === cat.id ? 'ativo' : ''}"
                data-categoria="${cat.id}">
            <i class="bi ${cat.icone}"></i>
            <span>${cat.nome}</span>
        </button>
    `).join('');

    filtrosContainer.querySelectorAll('.filtro_pill').forEach((btn) => {
        btn.addEventListener('click', () => {
            categoriaSelecionada = btn.dataset.categoria;
            renderizarBotoesCategoria();
            renderizarCatalogo();
        });
    });
}

function filtrarEOrdenarProdutos() {
    const termo = termoBusca.trim().toLowerCase();

    const filtrados = produtos.filter((item) => {
        const bateCategoria = categoriaSelecionada === 'todas' || item.secao === categoriaSelecionada;
        if (!bateCategoria) return false;

        if (!termo) return true;
        const textoBusca = [
            item.nome,
            item.categoria,
            item.marca,
            item.descricao,
            item.descricaoCompleta,
            ...(item.indicacoes || [])
        ].join(' ').toLowerCase();

        return textoBusca.includes(termo);
    });

    if (ordenacaoAtual === 'menor-preco') {
        filtrados.sort((a, b) => a.precoNumero - b.precoNumero);
    } else if (ordenacaoAtual === 'maior-preco') {
        filtrados.sort((a, b) => b.precoNumero - a.precoNumero);
    } else if (ordenacaoAtual === 'az') {
        filtrados.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    }

    return filtrados;
}

function renderizarCatalogo() {
    const lista = filtrarEOrdenarProdutos();

    contadorProdutos.textContent = lista.length === 1
        ? '1 produto encontrado'
        : `${lista.length} produtos encontrados`;

    if (lista.length === 0) {
        containerListagem.innerHTML = `
            <div class="estado_vazio">
                <i class="bi bi-search display-5 text-secondary"></i>
                <h2 class="mt-3">Nenhum produto encontrado</h2>
                <p class="text-secondary mb-3">Tente buscar por outro termo ou limpar os filtros de categoria.</p>
                <button type="button" class="botao" onclick="resetarFiltros()">Mostrar todos os produtos</button>
            </div>
        `;
        return;
    }

    if (categoriaSelecionada === 'todas' && ordenacaoAtual === 'relevancia' && !termoBusca.trim()) {
        containerListagem.innerHTML = categoriasCatalogo.map((cat) => {
            const itensCat = lista.filter((p) => p.secao === cat.id);
            if (itensCat.length === 0) return '';
            return `
                <section class="secao_categoria_bloco" id="${cat.id}">
                    <div class="secao_categoria_titulo">
                        <h2>${cat.nome}</h2>
                        <span>${itensCat.length} ${itensCat.length === 1 ? 'item' : 'itens'}</span>
                    </div>
                    <div class="produtos_grid">
                        ${itensCat.map((item) => criarCardProdutoHTML(item, '../')).join('')}
                    </div>
                </section>
            `;
        }).join('');
    } else {
        containerListagem.innerHTML = `
            <div class="produtos_grid">
                ${lista.map((item) => criarCardProdutoHTML(item, '../')).join('')}
            </div>
        `;
    }
}

function resetarFiltros() {
    categoriaSelecionada = 'todas';
    termoBusca = '';
    ordenacaoAtual = 'relevancia';
    inputBusca.value = '';
    selectOrdenacao.value = 'relevancia';
    renderizarBotoesCategoria();
    renderizarCatalogo();
}

inputBusca.addEventListener('input', (e) => {
    termoBusca = e.target.value;
    renderizarCatalogo();
});

selectOrdenacao.addEventListener('change', (e) => {
    ordenacaoAtual = e.target.value;
    renderizarCatalogo();
});

renderizarBotoesCategoria();
renderizarCatalogo();
