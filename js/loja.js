function obterPrefixoProjeto() {
    const caminho = window.location.pathname.replace(/\\/g, '/');
    const emSubpasta = /\/(produto|login|cadastro|esqueci-Senha)\//i.test(caminho);
    return emSubpasta ? '../' : '';
}

function obterCarrinho() {
    try {
        return JSON.parse(localStorage.getItem('rec_carrinho') || '[]');
    } catch {
        return [];
    }
}

function salvarCarrinho(itens) {
    localStorage.setItem('rec_carrinho', JSON.stringify(itens));
    atualizarBadgeCarrinho();
    renderizarDrawerCarrinho();
}

function adicionarAoCarrinho(produtoId, quantidade = 1) {
    if (typeof produtos === 'undefined') return;
    const prod = produtos.find((p) => p.id === produtoId);
    if (!prod) return;

    const carrinho = obterCarrinho();
    const existente = carrinho.find((item) => item.id === produtoId);

    if (existente) {
        existente.quantidade += quantidade;
    } else {
        carrinho.push({
            id: prod.id,
            nome: prod.nome,
            precoNumero: prod.precoNumero,
            preco: prod.preco,
            imagem: prod.imagem,
            volume: prod.volume,
            quantidade
        });
    }

    salvarCarrinho(carrinho);
    mostrarToast(`${prod.nome} adicionado ao carrinho!`);
}

function alterarQuantidadeCarrinho(produtoId, delta) {
    const carrinho = obterCarrinho()
        .map((item) => {
            if (item.id === produtoId) {
                return { ...item, quantidade: item.quantidade + delta };
            }
            return item;
        })
        .filter((item) => item.quantidade > 0);

    salvarCarrinho(carrinho);
}

function removerDoCarrinho(produtoId) {
    const carrinho = obterCarrinho().filter((item) => item.id !== produtoId);
    salvarCarrinho(carrinho);
}

function limparCarrinho() {
    salvarCarrinho([]);
}

function atualizarBadgeCarrinho() {
    const badges = document.querySelectorAll('[data-carrinho-count]');
    const totalItens = obterCarrinho().reduce((soma, item) => soma + item.quantidade, 0);
    badges.forEach((el) => {
        el.textContent = totalItens;
    });
}

function mostrarToast(mensagem) {
    let toast = document.getElementById('rec-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'rec-toast';
        toast.className = 'toast_loja';
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<i class="bi bi-check-circle-fill text-success"></i><span>${mensagem}</span>`;
    toast.classList.add('visivel');

    clearTimeout(window.__recToastTimer);
    window.__recToastTimer = setTimeout(() => {
        toast.classList.remove('visivel');
    }, 2600);
}

function criarCardProdutoHTML(item, prefixo) {
    const urlDetalhes = `${prefixo}produto/detalhes.html?id=${encodeURIComponent(item.id)}`;
    return `
        <article class="produto">
            <div>
                <div class="produto_topo">
                    <span class="produto_badge">${item.badge || 'Qualidade R&C'}</span>
                    <span class="produto_volume">${item.volume || ''}</span>
                </div>
                <a href="${urlDetalhes}" class="produto_imagem_link" aria-label="Ver detalhes de ${item.nome}">
                    <img src="${prefixo}assets/${item.imagem}" alt="${item.alt}" loading="lazy">
                </a>
                <p class="categoria">${item.categoria}</p>
                <a href="${urlDetalhes}" class="produto_titulo_link">
                    <h3>${item.nome}</h3>
                </a>
                <p class="descricao">${item.descricao}</p>
            </div>
            <div class="produto_rodape">
                <div class="preco_linha">
                    <p class="preco">${item.preco}</p>
                    <span class="rendimento_tag">${item.marca || 'R&C'}</span>
                </div>
                <div class="produto_acoes">
                    <a href="${urlDetalhes}" class="botao_secundario">
                        <i class="bi bi-eye"></i> Detalhes
                    </a>
                    <button type="button" class="botao" onclick="adicionarAoCarrinho('${item.id}')" aria-label="Adicionar ${item.nome} ao carrinho">
                        <i class="bi bi-cart-plus"></i>
                    </button>
                </div>
            </div>
        </article>
    `;
}

function inicializarEstruturaCarrinhoEUsuario() {
    const prefixo = obterPrefixoProjeto();

    // Atualizar estado do usuário no menu
    const areaUsuario = document.getElementById('area-usuario-menu');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');
    if (areaUsuario && usuarioLogado) {
        const primeiroNome = (usuarioLogado.nome || 'Cliente').split(' ')[0];
        areaUsuario.innerHTML = `
            <span class="usuario_pill">
                <i class="bi bi-person-check-fill"></i> Olá, ${primeiroNome}
                <button type="button" class="btn_sair" onclick="sairDaConta()">Sair</button>
            </span>
        `;
    }

    // Injetar offcanvas do carrinho se ainda não existir
    if (!document.getElementById('offcanvasCarrinho')) {
        document.body.insertAdjacentHTML('beforeend', `
            <div class="offcanvas offcanvas-end" tabindex="-1" id="offcanvasCarrinho" aria-labelledby="offcanvasCarrinhoLabel">
                <div class="offcanvas-header border-bottom">
                    <h5 class="offcanvas-title fw-bold" id="offcanvasCarrinhoLabel">
                        <i class="bi bi-bag-check me-2"></i>Seu Carrinho
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Fechar"></button>
                </div>
                <div class="offcanvas-body d-flex flex-column" id="conteudo-drawer-carrinho"></div>
            </div>
        `);
    }

    atualizarBadgeCarrinho();
    renderizarDrawerCarrinho();
}

function sairDaConta() {
    localStorage.removeItem('usuarioLogado');
    window.location.reload();
}

function renderizarDrawerCarrinho() {
    const container = document.getElementById('conteudo-drawer-carrinho');
    if (!container) return;

    const prefixo = obterPrefixoProjeto();
    const carrinho = obterCarrinho();

    if (carrinho.length === 0) {
        container.innerHTML = `
            <div class="text-center my-auto py-5">
                <i class="bi bi-cart3 display-4 text-secondary"></i>
                <p class="mt-3 fw-bold mb-1">Seu carrinho está vazio</p>
                <p class="text-secondary small mb-4">Explore nosso catálogo de produtos de limpeza para casa e empresa.</p>
                <a href="${prefixo}produto/produto.html" class="botao">Ver Produtos</a>
            </div>
        `;
        return;
    }

    let total = 0;
    const itensHTML = carrinho.map((item) => {
        const subtotal = item.precoNumero * item.quantidade;
        total += subtotal;
        return `
            <div class="d-flex gap-3 align-items-center py-3 border-bottom">
                <img src="${prefixo}assets/${item.imagem}" alt="${item.nome}" style="width: 56px; height: 56px; object-fit: contain;" class="rounded bg-light p-1">
                <div class="flex-grow-1">
                    <p class="fw-bold mb-0 small">${item.nome}</p>
                    <p class="text-secondary mb-1" style="font-size: 12px;">${item.preco} un.</p>
                    <div class="d-flex align-items-center gap-2">
                        <button type="button" class="btn btn-sm btn-outline-dark rounded-pill px-2 py-0" onclick="alterarQuantidadeCarrinho('${item.id}', -1)">-</button>
                        <span class="fw-bold small">${item.quantidade}</span>
                        <button type="button" class="btn btn-sm btn-outline-dark rounded-pill px-2 py-0" onclick="alterarQuantidadeCarrinho('${item.id}', 1)">+</button>
                        <button type="button" class="btn btn-sm text-danger ms-auto p-0" onclick="removerDoCarrinho('${item.id}')" title="Remover">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const totalFormatado = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    container.innerHTML = `
        <div class="flex-grow-1 overflow-auto">${itensHTML}</div>
        <div class="pt-3 border-top mt-3">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="text-secondary fw-semibold">Total estimado</span>
                <span class="fs-4 fw-extrabold">${totalFormatado}</span>
            </div>
            <button type="button" class="botao w-100 mb-2" onclick="finalizarPedidoCarrinho()">
                <i class="bi bi-check2-circle"></i> Finalizar Pedido
            </button>
            <button type="button" class="botao_secundario w-100" onclick="limparCarrinho()">
                Esvaziar Carrinho
            </button>
        </div>
    `;
}

function finalizarPedidoCarrinho() {
    const prefixo = obterPrefixoProjeto();
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');

    if (!usuarioLogado) {
        alert('Entre na sua conta ou faça o cadastro para concluir o pedido!');
        window.location.href = `${prefixo}login/login.html`;
        return;
    }

    const total = obterCarrinho().reduce((acc, item) => acc + item.precoNumero * item.quantidade, 0);
    const totalFormatado = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    alert(`Pedido confirmado para ${usuarioLogado.nome}!\nTotal: ${totalFormatado}\nObrigado por comprar na R&C Products.`);
    limparCarrinho();
}

document.addEventListener('DOMContentLoaded', inicializarEstruturaCarrinhoEUsuario);
