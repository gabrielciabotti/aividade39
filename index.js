const containerDestaques = document.getElementById('lista-produtos');
const containerCategorias = document.getElementById('grid-categorias-home');

if (containerCategorias && typeof categoriasCatalogo !== 'undefined') {
    categoriasCatalogo.forEach((cat) => {
        const total = produtos.filter((p) => p.secao === cat.id).length;
        containerCategorias.insertAdjacentHTML('beforeend', `
            <a href="produto/produto.html?categoria=${encodeURIComponent(cat.id)}" class="categoria_card">
                <span class="categoria_icone"><i class="bi ${cat.icone}"></i></span>
                <div>
                    <h3>${cat.nome}</h3>
                    <p>${cat.resumo}</p>
                </div>
                <span class="categoria_qtd">${total} itens</span>
            </a>
        `);
    });
}

if (containerDestaques && typeof produtos !== 'undefined') {
    const destaques = produtos.filter((item) => item.destaque).slice(0, 6);
    const listaExibir = destaques.length >= 6 ? destaques : produtos.slice(0, 6);

    listaExibir.forEach((item) => {
        containerDestaques.insertAdjacentHTML('beforeend', criarCardProdutoHTML(item, ''));
    });
}
