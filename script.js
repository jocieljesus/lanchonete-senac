const produtos = [
    {
      id: 1,
      nome: "Empada de Frango",
      categoria: "lanches",
      preco: 6.0,
      icone: "🍔",
      descricao: "Empadinha de massa podre com recheio de frango"
    },
    {
      id: 2,
      nome: "Brownie",
      categoria: "sobremesas",
      preco: 5.0,
      icone: "🥓",
      descricao: "Bolo de chocolate com uma casquinha fina e crocante por cima."
    },
    {
      id: 4,
      nome: "Refrigerante Lata",
      categoria: "bebidas",
      preco: 5.0,
      icone: "🥤",
      descricao: "350ml bem gelado (Coca Cola ou Guaraná)."
    },
    {
      id: 5,
      nome: "Suco Natural de Laranja",
      categoria: "bebidas",
      preco: 6.0,
      icone: "🍊",
      descricao: "210ml de suco da marca natual one, 100% suco."
    },
    {
      id: 6,
      nome: "Sanduiche Natural",
      categoria: "lanches",
      preco: 10.0,
      icone: "🍫",
      descricao: "Sanduiche natural de frango com cenoura e milho e requeijao cremoso"
    },
     {
      id: 7,
      nome: "Empada de Frango",
      categoria: "lanches",
      preco: 6.0,
      icone: "🍔",
      descricao: "Empadinha de massa podre com recheio de frango"
    },
    {
      id: 8,
      nome: "Brownie",
      categoria: "sobremesas",
      preco: 5.0,
      icone: "🥓",
      descricao: "Bolo de chocolate com uma casquinha fina e crocante por cima."
    },
    {
      id: 9,
      nome: "Refrigerante Lata",
      categoria: "bebidas",
      preco: 5.0,
      icone: "🥤",
      descricao: "350ml bem gelado (Coca Cola ou Guaraná)."
    },
    {
      id: 10,
      nome: "Suco Natural de Laranja",
      categoria: "bebidas",
      preco: 6.0,
      icone: "🍊",
      descricao: "210ml de suco da marca natual one, 100% suco."
    },
    {
      id: 11,
      nome: "Sanduiche Natural",
      categoria: "lanches",
      preco: 10.0,
      icone: "🍫",
      descricao: "Sanduiche natural de frango com cenoura e milho e requeijao cremoso"
    },
     {
      id: 12,
      nome: "Àgua",
      categoria: "lanches",
      preco: 6.0,
      icone: "🫗",
      descricao: "Empadinha de massa podre com recheio de frango"
    },
    {
      id: 13,
      nome: "Brownie",
      categoria: "sobremesas",
      preco: 5.0,
      icone: "🥓",
      descricao: "Bolo de chocolate com uma casquinha fina e crocante por cima."
    },
    {
      id: 14,
      nome: "Café",
      categoria: "bebidas",
      preco: 5.0,
      icone: "☕",
      descricao: "350ml bem gelado (Coca Cola ou Guaraná)."
    },
    {
      id: 15,
      nome: "Todinho",
      categoria: "bebidas",
      preco: 6.0,
      icone: "🧃",
      descricao: "210ml de suco da marca natual one, 100% suco."
    },
    {
      id: 16,
      nome: "Pao Pizza",
      categoria: "lanches",
      preco: 10.0,
      icone: "🥙",
      descricao: "Sanduiche natural de frango com cenoura e milho e requeijao cremoso"
    }
  ];
  
  let carrinho = JSON.parse(localStorage.getItem("devburger_carrinho")) || [];
  let categoriaAtual = "todos";
  let termoBusca = "";
  let enderecoEntrega = "";
  let toastTimeout = null;
  
  const gridProdutos = document.querySelector("#grid-produtos");
  const inputBusca = document.querySelector("#input-busca");
  const containerFiltros = document.querySelector("#container-filtros");
  const badgeCarrinho = document.querySelector("#badge-carrinho");
  const drawerCarrinho = document.querySelector("#drawer-carrinho");
  const overlayCarrinho = document.querySelector("#overlay-carrinho");
  const listaCarrinho = document.querySelector("#lista-carrinho");
  const valorTotalEl = document.querySelector("#valor-total");
  const inputCep = document.querySelector("#input-cep");
  const btnBuscarCep = document.querySelector("#btn-buscar-cep");
  const enderecoResultado = document.querySelector("#endereco-resultado");
  const btnFinalizar = document.querySelector("#btn-finalizar");
  const toastEl = document.querySelector("#toast");
  
  const formatarMoeda = (valor) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  
  function renderizarProdutos() {
    const produtosFiltrados = produtos.filter((produto) => {
      const bateCategoria =
        categoriaAtual === "todos" || produto.categoria === categoriaAtual;
      const bateBusca =
        produto.nome.toLowerCase().includes(termoBusca) ||
        produto.descricao.toLowerCase().includes(termoBusca);
  
      return bateCategoria && bateBusca;
    });
  
    if (produtosFiltrados.length === 0) {
      gridProdutos.innerHTML = `
        <p class="mensagem-vazia">Nenhum item encontrado para "${termoBusca}".</p>
      `;
      return;
    }
  
    gridProdutos.innerHTML = produtosFiltrados
      .map(
        ({ id, nome, categoria, preco, icone, descricao }) => `
        <article class="card-produto">
          <div class="card-imagem">${icone}</div>
          <div class="card-info">
            <span class="card-categoria">${categoria}</span>
            <h3>${nome}</h3>
            <p class="card-descricao">${descricao}</p>
            <div class="card-rodape">
              <span class="card-preco">${formatarMoeda(preco)}</span>
              <button class="btn-adicionar" data-id="${id}">+ Adicionar</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }
  
  function salvarEAtualizarCarrinho() {
    localStorage.setItem("devburger_carrinho", JSON.stringify(carrinho));
    renderizarCarrinho();
  }
  
  function adicionarAoCarrinho(idProduto) {
    const produto = produtos.find((p) => p.id === idProduto);
    if (!produto) return;
  
    const itemExistente = carrinho.find((item) => item.id === idProduto);
  
    if (itemExistente) {
      itemExistente.quantidade += 1;
    } else {
      carrinho.push({ ...produto, quantidade: 1 });
    }
  
    salvarEAtualizarCarrinho();
    mostrarToast(`"${produto.nome}" adicionado ao carrinho!`);
  }
  
  function alterarQuantidade(idProduto, delta) {
    const item = carrinho.find((i) => i.id === idProduto);
    if (!item) return;
  
    item.quantidade += delta;
  
    if (item.quantidade <= 0) {
      carrinho = carrinho.filter((i) => i.id !== idProduto);
    }
  
    salvarEAtualizarCarrinho();
  }
  
  function renderizarCarrinho() {
    const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
    badgeCarrinho.textContent = totalItens;
  
    const totalPreco = carrinho.reduce(
      (acc, item) => acc + item.preco * item.quantidade,
      0
    );
    valorTotalEl.textContent = formatarMoeda(totalPreco);
  
    if (carrinho.length === 0) {
      listaCarrinho.innerHTML = `<p class="mensagem-vazia">Seu carrinho está vazio.</p>`;
      return;
    }
  
    listaCarrinho.innerHTML = carrinho
      .map(
        (item) => `
        <div class="item-carrinho">
          <div class="item-info">
            <h4>${item.icone} ${item.nome}</h4>
            <p>${formatarMoeda(item.preco)} cada</p>
          </div>
          <div class="item-controles">
            <button class="btn-qtd" data-acao="diminuir" data-id="${item.id}">-</button>
            <span>${item.quantidade}</span>
            <button class="btn-qtd" data-acao="aumentar" data-id="${item.id}">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }
  
  async function buscarCep() {
    const cep = inputCep.value.replace(/\D/g, "");
  
    if (cep.length !== 8) {
      enderecoResultado.textContent = "Digite um CEP válido com 8 números.";
      enderecoEntrega = "";
      return;
    }
  
    enderecoResultado.textContent = "Buscando endereço...";
  
    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();
  
      if (dados.erro) {
        enderecoResultado.textContent = "CEP não encontrado.";
        enderecoEntrega = "";
        return;
      }
  
      enderecoEntrega = `${dados.logradouro}, ${dados.bairro} - ${dados.localidade}/${dados.uf}`;
      enderecoResultado.textContent = `📍 ${enderecoEntrega}`;
    } catch (erro) {
      enderecoResultado.textContent = "Erro ao consultar o CEP. Tente novamente.";
      enderecoEntrega = "";
    }
  }

  function finalizarPedido() {
    if (carrinho.length === 0) {
      mostrarToast("Adicione pelo menos um item antes de finalizar.");
      return;
    }
  
    const resumoItens = carrinho
      .map(
        (item) =>
          `• ${item.quantidade}x ${item.nome} (${formatarMoeda(item.preco * item.quantidade)})`
      )
      .join("\n");
  
    const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
    const textoEndereco = enderecoEntrega
      ? `\n*Entrega:* ${enderecoEntrega}`
      : "\n*Entrega:* Retirada no balcão";
  
    const mensagem = `Olá! Gostaria de fazer o pedido:\n\n${resumoItens}\n${textoEndereco}\n\n*Total: ${formatarMoeda(total)}*`;
  
    const numeroWhatsApp = "5561999999999"; 
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  }
  
  function alternarCarrinho(abrir) {
    drawerCarrinho.classList.toggle("aberto", abrir);
    overlayCarrinho.classList.toggle("oculto", !abrir);
    drawerCarrinho.setAttribute("aria-hidden", String(!abrir));
  }
  
  function mostrarToast(mensagem) {
    toastEl.textContent = mensagem;
    toastEl.classList.remove("oculto");
  
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.add("oculto");
    }, 2200);
  }
  
  // 9. EVENT LISTENERS
  inputBusca.addEventListener("input", (event) => {
    termoBusca = event.target.value.trim().toLowerCase();
    renderizarProdutos();
  });
  
  containerFiltros.addEventListener("click", (event) => {
    const botao = event.target.closest(".btn-filtro");
    if (!botao) return;
  
    document.querySelectorAll(".btn-filtro").forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
  
    categoriaAtual = botao.dataset.categoria;
    renderizarProdutos();
  });
  
  gridProdutos.addEventListener("click", (event) => {
    const botao = event.target.closest(".btn-adicionar");
    if (!botao) return;
  
    adicionarAoCarrinho(Number(botao.dataset.id));
  });
  
  listaCarrinho.addEventListener("click", (event) => {
    const botao = event.target.closest(".btn-qtd");
    if (!botao) return;
  
    const id = Number(botao.dataset.id);
    const delta = botao.dataset.acao === "aumentar" ? 1 : -1;
    alterarQuantidade(id, delta);
  });
  
  document.querySelector("#btn-abrir-carrinho").addEventListener("click", () => alternarCarrinho(true));
  document.querySelector("#btn-fechar-carrinho").addEventListener("click", () => alternarCarrinho(false));
  overlayCarrinho.addEventListener("click", () => alternarCarrinho(false));
  
  btnBuscarCep.addEventListener("click", buscarCep);
  btnFinalizar.addEventListener("click", finalizarPedido);
  

  renderizarProdutos();
  renderizarCarrinho();