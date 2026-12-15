const containerDetalhes = document.getElementById('detalhes-main');
const params = new URLSearchParams(window.location.search);
const idSolicitado = params.get('id');

let quantidadeAtual = 1;

function encontrarProdutoExato() {
    if (!idSolicitado) return produtos[0];
    return produtos.find((p) => p.id === idSolicitado) || null;
}

function alterarQtdDetalhe(delta) {
    quantidadeAtual = Math.max(1, quantidadeAtual + delta);
    const elQtd = document.getElementById('qtd-detalhe');
    if (elQtd) elQtd.textContent = quantidadeAtual;
}

function comprarAgoraDetalhe(produtoId) {
    adicionarAoCarrinho(produtoId, quantidadeAtual);
    const drawerEl = document.getElementById('offcanvasCarrinho');
    if (drawerEl && typeof bootstrap !== 'undefined') {
        const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(drawerEl);
        offcanvas.show();
    }
}

function renderizarPaginaDetalhes() {
    const produto = encontrarProdutoExato();

    if (!produto) {
        containerDetalhes.innerHTML = `
            <section class="ficha_card text-center py-5">
                <i class="bi bi-exclamation-circle display-4 text-danger"></i>
                <h1 class="mt-3">Produto não encontrado</h1>
                <p class="text-secondary mb-4">O item solicitado não está disponível ou o link está incorreto.</p>
                <a href="produto.html" class="botao">Voltar para o catálogo</a>
            </section>
        `;
        return;
    }

    document.title = `R&C Products | ${produto.nome}`;

    const specsRows = Object.entries(produto.especificacoes || {})
        .map(([chave, valor]) => `
            <tr>
                <th>${chave}</th>
                <td>${valor}</td>
            </tr>
        `).join('');

    const indicacoesHTML = (produto.indicacoes || [])
        .map((ind) => `<li><i class="bi bi-check-circle-fill"></i><span>${ind}</span></li>`)
        .join('');

    const passosHTML = (produto.modoDeUso || [])
        .map((passo, idx) => `
            <li>
                <span class="passo_num">${idx + 1}</span>
                <span>${passo}</span>
            </li>
        `).join('');

    const relacionados = produtos
        .filter((p) => p.id !== produto.id && p.secao === produto.secao)
        .concat(produtos.filter((p) => p.id !== produto.id && p.secao !== produto.secao))
        .slice(0, 3);

    containerDetalhes.innerHTML = `
        <nav class="migalhas" aria-label="Caminho de navegação">
            <a href="../index.html">Home</a>
            <span>/</span>
            <a href="produto.html">Produtos</a>
            <span>/</span>
            <a href="produto.html?categoria=${encodeURIComponent(produto.secao)}">${produto.categoria}</a>
            <span>/</span>
            <span>${produto.nome}</span>
        </nav>

        <section class="detalhe_cartao">
            <div class="detalhe_galeria">
                <div class="detalhe_galeria_topo">
                    <span class="produto_badge">${produto.badge}</span>
                    <span class="produto_volume">${produto.volume}</span>
                </div>
                <div class="detalhe_imagem_wrap">
                    <img src="../assets/${produto.imagem}" alt="${produto.alt}">
                </div>
            </div>

            <div class="detalhe_info">
                <span class="etiqueta">${produto.categoria}</span>
                <h1>${produto.nome}</h1>
                <p class="detalhe_marca">Marca: <strong>${produto.marca}</strong> • Fragrância: <strong>${produto.fragrancia}</strong></p>
                <p class="detalhe_resumo">${produto.descricaoCompleta}</p>

                <div class="detalhe_preco_box">
                    <div class="detalhe_preco">${produto.preco}</div>
                    <div class="detalhe_rendimento">
                        <i class="bi bi-lightning-charge-fill"></i>
                        <span>${produto.rendimento}</span>
                    </div>
                </div>

                <div class="compra_controles">
                    <div class="seletor_qtd" aria-label="Quantidade">
                        <button type="button" onclick="alterarQtdDetalhe(-1)" aria-label="Diminuir quantidade">-</button>
                        <span id="qtd-detalhe">1</span>
                        <button type="button" onclick="alterarQtdDetalhe(1)" aria-label="Aumentar quantidade">+</button>
                    </div>

                    <button type="button" class="botao flex-grow-1" onclick="adicionarAoCarrinho('${produto.id}', quantidadeAtual)">
                        <i class="bi bi-cart-plus"></i> Adicionar ao carrinho
                    </button>

                    <button type="button" class="botao_secundario" onclick="comprarAgoraDetalhe('${produto.id}')">
                        Comprar agora
                    </button>
                </div>

                <div class="detalhe_vantagens">
                    <div><i class="bi bi-check2-circle"></i> Pronta entrega Casa &amp; Empresa</div>
                    <div><i class="bi bi-shield-check"></i> Fórmula testada e segura</div>
                    <div><i class="bi bi-box-seam"></i> Embalagem lacrada de fábrica</div>
                    <div><i class="bi bi-receipt"></i> Emissão para CPF ou CNPJ</div>
                </div>
            </div>
        </section>

        <section class="ficha_grid">
            <div class="d-flex flex-column gap-4">
                <article class="ficha_card">
                    <h2>Onde aplicar</h2>
                    <ul class="lista_indicacoes">${indicacoesHTML}</ul>
                </article>

                <article class="ficha_card">
                    <h2>Modo de uso</h2>
                    <ol class="lista_passos">${passosHTML}</ol>
                </article>
            </div>

            <div class="d-flex flex-column gap-4">
                <article class="ficha_card">
                    <h2>Especificações técnicas</h2>
                    <table class="tabela_specs">
                        <tbody>${specsRows}</tbody>
                    </table>
                    <div class="alerta_cuidados">
                        <i class="bi bi-exclamation-triangle-fill"></i>
                        <div>
                            <strong>Cuidados e segurança:</strong><br>
                            ${produto.cuidados}
                        </div>
                    </div>
                </article>
            </div>
        </section>

        <section aria-label="Produtos relacionados">
            <div class="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                <h2 class="relacionados_titulo m-0">Produtos <span class="titulo_cinza">relacionados</span></h2>
                <a href="produto.html" class="botao_secundario">Ver catálogo completo</a>
            </div>
            <div class="produtos_grid">
                ${relacionados.map((item) => criarCardProdutoHTML(item, '../')).join('')}
            </div>
        </section>
    `;
}

renderizarPaginaDetalhes();
