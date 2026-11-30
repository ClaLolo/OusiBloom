// =======================================================
// 1. CATÁLOGO COMPLETO DO SITE (PARA BUSCA GLOBAL)
// =======================================================
const CATALOGO_COMPLETO = [
  // --- BEBÊS ---
  { nome: 'Conjunto Batinha & Bloomer Margaridas', preco: 89.90, parcela: 'ou 3x de R$ 29,97 sem juros', imagem: 'img/conjunto bebe 1.png', etiqueta: '100% Algodão', corEtiqueta: '', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Conjunto Batinha & Tapa-Fralda Xadrez Vichy', preco: 89.90, parcela: 'ou 3x de R$ 29,97 sem juros', imagem: 'img/conjunto bebe 2.png', etiqueta: 'Mais Vendidos', corEtiqueta: 'etiqueta-azul', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Conjunto Xadrez Vichy Verde-Água', preco: 94.90, parcela: 'ou 2x de R$ 31,63 sem juros', imagem: 'img/conjunto bebe 3.png', etiqueta: 'Maternidade', corEtiqueta: '', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Conjunto Listrado Verde Sálvia', preco: 109.90, parcela: 'ou 3x de R$ 36,63 sem juros', imagem: 'img/conjunto bebe 4.png', etiqueta: 'Presente', corEtiqueta: 'etiqueta-azul', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Kit 3 Peças Beisebol "Future All-Star"', preco: 129.90, parcela: 'ou 3x de R$ 43,30 sem juros', imagem: 'img/conjunto bebe 5.png', etiqueta: 'Mais Vendidos', corEtiqueta: 'etiqueta-azul', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Conjunto Body Polo Creme & Short Listrado', preco: 104.90, parcela: 'ou 3x de R$ 34,97 sem juros', imagem: 'img/conjunto bebe 6.png', etiqueta: 'Presente', corEtiqueta: 'etiqueta-azul', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Conjunto Camisa & Bermuda Listrado Bege', preco: 114.90, parcela: 'ou 3x de R$ 38,30 sem juros', imagem: 'img/conjunto bebe 7.png', etiqueta: 'Presente', corEtiqueta: 'etiqueta-azul', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },
  { nome: 'Body Suedine Abelhinhas Feliz', preco: 49.90, parcela: 'ou 2x de R$ 24,95 sem juros', imagem: 'img/conjunto bebe 8.png', etiqueta: 'Presente', corEtiqueta: 'etiqueta-azul', categoria: 'Bebês', tamanhos: ['RN', 'P', 'M', 'G'] },

  // --- MENINAS ---
  { nome: 'Conjunto Ma Chérie Cerejinhas', preco: 114.90, parcela: 'ou 3x de R$ 38,30 sem juros', imagem: 'img/conjunto menina 1.png', etiqueta: 'Destaque', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Jardim Floral Creme', preco: 119.90, parcela: 'ou 3x de R$ 39,97 sem juros', imagem: 'img/conjunto menina 2.png', etiqueta: 'Novo', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Brisa Verde-Água Laise', preco: 104.90, parcela: 'ou 3x de R$ 34,97 sem juros', imagem: 'img/conjunto menina 3.png', etiqueta: 'Conforto', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Vestido Listrado Sol de Verão', preco: 99.90, parcela: 'ou 3x de R$ 33,30 sem juros', imagem: 'img/conjunto menina 4.png', etiqueta: 'Mais Vendidos', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Raio de Sol Bordado', preco: 124.90, parcela: 'ou 3x de R$ 41,63 sem juros', imagem: 'img/conjunto menina 5.png', etiqueta: 'Destaque', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Vestido Jardim Encantado', preco: 112.90, parcela: 'ou 3x de R$ 37,63 sem juros', imagem: 'img/conjunto menina 6.png', etiqueta: 'Novo', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Macacão Pantacourt Listras Botânicas', preco: 109.90, parcela: 'ou 3x de R$ 36,63 sem juros', imagem: 'img/conjunto menina 7.png', etiqueta: 'Conforto', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Tricô Corações & Jeans Rosa', preco: 139.90, parcela: 'ou 3x de R$ 46,63 sem juros', imagem: 'img/conjunto menina 8.png', etiqueta: 'Inverno', corEtiqueta: '', categoria: 'Meninas', tamanhos: ['2', '4', '6', '8', '10', '12'] },

  // --- MENINOS ---
  { nome: 'Conjunto Waffle Creme Passeio', preco: 119.90, parcela: 'ou 3x de R$ 33,30 sem juros', imagem: 'img/conjunto menino 1.png', etiqueta: 'Sofisticado', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Polo Ursinho & Short Listrado', preco: 114.90, parcela: 'ou 3x de R$ 38,30 sem juros', imagem: 'img/conjunto menino 2.png', etiqueta: 'Mais vendido', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Moletom Ursinho Marinho', preco: 129.90, parcela: 'ou 3x de R$ 43,30 sem juros', imagem: 'img/conjunto menino 3.png', etiqueta: 'Inverno', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Social Leve Azul & Areia', preco: 124.90, parcela: 'ou 3x de R$ 41,63 sem juros', imagem: 'img/conjunto menino 4.png', etiqueta: 'Social', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Henley Listras & Short Sálvia', preco: 99.90, parcela: 'ou 3x de R$ 33,30 sem juros', imagem: 'img/conjunto menino 5.png', etiqueta: 'Sofisticado', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Polo Náutico & Short Vermelho', preco: 114.90, parcela: 'ou 3x de R$ 38,30 sem juros', imagem: 'img/conjunto menino 6.png', etiqueta: 'Conjunto vibrante', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Moletom Capuz Cacau', preco: 134.90, parcela: 'ou 3x de R$ 44,97 sem juros', imagem: 'img/conjunto menino 7.png', etiqueta: 'Inverno', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },
  { nome: 'Conjunto Camisa Bata & Short Veleiros', preco: 124.90, parcela: 'ou 3x de R$ 41,63 sem juros', imagem: 'img/conjunto menino 8.png', etiqueta: 'Meia estação', corEtiqueta: 'etiqueta-azul', categoria: 'Meninos', tamanhos: ['2', '4', '6', '8', '10', '12'] },

  // --- SAPATOS ---
  { nome: 'Sapatilha Boneca Trama Creme', preco: 84.90, parcela: 'ou 2x de R$ 28,30 sem juros', imagem: 'img/sapato menina 1.png', etiqueta: 'Delicado', corEtiqueta: '', categoria: 'Sapatos', tamanhos: ['24', '26', '28', '30', '32'] },
  { nome: 'Bota Coturno Aventura Mostarda', preco: 119.90, parcela: 'ou 2x de R$ 39,97 sem juros', imagem: 'img/sapato menino 4.png', etiqueta: 'Estilo', corEtiqueta: '', categoria: 'Sapatos', tamanhos: ['24', '26', '28', '30', '32'] },

  // --- ACESSÓRIOS ---
  { nome: 'Kit 3 Babadores Bandana Algodão', preco: 44.90, parcela: 'à vista no Pix ou cartão', imagem: 'img/acessorio bebe  (1).png', etiqueta: 'Kit prático', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Naninha Ursinho Pelúcia Bege', preco: 59.90, parcela: 'ou 2x de R$ 29,95 sem juros', imagem: 'img/acessorio bebe  (2).png', etiqueta: 'Ultra macio', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Kit 2 Faixas Malha Canelada Laço', preco: 34.90, parcela: 'à vista no Pix ou cartão', imagem: 'img/acessorio bebe  (3).png', etiqueta: 'Algodão macio', corEtiqueta: 'etiqueta-azul', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Prendedor de Chupeta Ursinho Teddy', preco: 32.90, parcela: 'à vista no Pix ou cartão', imagem: 'img/acessorio bebe (4).png', etiqueta: 'Dia a dia', corEtiqueta: 'etiqueta-azul', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Boné Jeans Claro Lacinhos & Corações', preco: 49.90, parcela: 'ou 2x de R$ 24,95 sem juros', imagem: 'img/acessorio menina  (1).png', etiqueta: 'Delicado', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['2 a 6 anos', '6 a 12 anos'] },
  { nome: 'Kit Elásticos & Presilhas Pastel Coração & Borboleta', preco: 24.90, parcela: 'à vista no Pix ou cartão', imagem: 'img/acessorio menina (4).png', etiqueta: 'Kit prático', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Bolsa Tiracolo Matelassê Rosa Coração', preco: 69.90, parcela: 'ou 2x de R$ 34,95 sem juros', imagem: 'img/acessorio menina  (3).png', etiqueta: 'Mocinhas', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Kit 5 Pulseiras Pastel Coração & Borboleta', preco: 39.90, parcela: 'à vista no Pix ou cartão', imagem: 'img/acessorio menina  (2).png', etiqueta: 'Estilo', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Bolsa Shoulder Bag Preta Active', preco: 69.90, parcela: 'ou 2x de R$ 34,95 sem juros', imagem: 'img/acessorio menino (1).png', etiqueta: 'Novidade', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Boné Infantil Azul-Marinho Super-Heróis', preco: 49.90, parcela: 'ou 2x de R$ 24,95 sem juros', imagem: 'img/acessorio menino (2).png', etiqueta: 'Passeio', corEtiqueta: 'etiqueta-azul', categoria: 'Acessórios', tamanhos: ['2 a 6 anos', '6 a 12 anos'] },
  { nome: 'Corrente Dupla Prateada para Calça', preco: 34.90, parcela: 'à vista no Pix ou cartão', imagem: 'img/acessorio menino (3).png', etiqueta: 'Estilo', corEtiqueta: '', categoria: 'Acessórios', tamanhos: ['Único'] },
  { nome: 'Boné Verde Oliva Jacaré Atoalhado', preco: 49.90, parcela: 'ou 2x de R$ 24,95 sem juros', imagem: 'img/acessorio menino (4).png', etiqueta: 'Festa', corEtiqueta: 'etiqueta-azul', categoria: 'Acessórios', tamanhos: ['2 a 6 anos', '6 a 12 anos'] }
];

// =======================================================
// 2. ATUALIZA CONTADORES (CARRINHO, FAVORITOS E CONTA)
// =======================================================
function atualizarContadores() {
  let carrinho = JSON.parse(localStorage.getItem('carrinhoOusi')) || [];
  let totalCarrinho = 0;
  for (let i = 0; i < carrinho.length; i++) {
    totalCarrinho += carrinho[i].qtd;
  }
  let badgeCarrinho = document.getElementById('contador-carrinho');
  if (badgeCarrinho) badgeCarrinho.innerText = totalCarrinho;

  let favoritos = JSON.parse(localStorage.getItem('favoritosOusi')) || [];
  let badgeFav = document.getElementById('contador-favoritos');
  if (badgeFav) badgeFav.innerText = favoritos.length;

  let usuario = JSON.parse(localStorage.getItem('usuarioOusi'));
  let btnConta = document.getElementById('btn-conta-topo');
  if (btnConta) {
    if (usuario && usuario.nome) {
      btnConta.innerText = '👤 Olá, ' + usuario.nome.split(' ')[0];
    } else {
      btnConta.innerText = '👤 Entrar / Criar Conta';
    }
  }

  atualizarCoracoesFavoritos();
}

// =======================================================
// 3. ADICIONA AO CARRINHO
// =======================================================
// =======================================================
// 3. ADICIONA AO CARRINHO (PEGA O TAMANHO DIRETO DO CARD)
// =======================================================
function adicionarCarrinho(nome, preco, imagem, idSelectTamanho) {
  let tamanho = 'Único';

  // 1º: Tenta achar o select pelo ID passado no botão
  if (idSelectTamanho) {
    let select = document.getElementById(idSelectTamanho);
    if (select) {
      tamanho = select.value;
    }
  }

  // 2º (Plano B automático): Se o ID no HTML estiver diferente ou faltando,
  // ele procura o <select> que está dentro do mesmo card do botão clicado!
  if (tamanho === 'Único' && typeof event !== 'undefined' && event && event.target) {
    let card = event.target.closest('.card-produto');
    if (card) {
      let selectDoCard = card.querySelector('select');
      if (selectDoCard) {
        tamanho = selectDoCard.value;
      }
    }
  }

  let carrinho = JSON.parse(localStorage.getItem('carrinhoOusi')) || [];
  let achou = false;

  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].nome === nome && carrinho[i].tamanho === tamanho) {
      carrinho[i].qtd += 1;
      achou = true;
    }
  }

  if (!achou) {
    carrinho.push({
      nome: nome,
      preco: preco,
      tamanho: tamanho,
      imagem: imagem,
      qtd: 1
    });
  }

  localStorage.setItem('carrinhoOusi', JSON.stringify(carrinho));
  atualizarContadores();
  alert('🛒 Adicionado ao carrinho: ' + nome + ' (Tam: ' + tamanho + ')');
}

// =======================================================
// 4. ADICIONA OU REMOVE DOS FAVORITOS
// =======================================================
function favoritarProduto(nome, preco, imagem) {
  let favoritos = JSON.parse(localStorage.getItem('favoritosOusi')) || [];
  let indice = -1;

  for (let i = 0; i < favoritos.length; i++) {
    if (favoritos[i].nome === nome) {
      indice = i;
    }
  }

  if (indice === -1) {
    favoritos.push({ nome: nome, preco: preco, imagem: imagem });
    alert('♡ "' + nome + '" foi salvo nos seus Favoritos!');
  } else {
    favoritos.splice(indice, 1);
    alert('Removido dos Favoritos: ' + nome);
  }

  localStorage.setItem('favoritosOusi', JSON.stringify(favoritos));
  atualizarContadores();

  // Atualiza também o coração se estiver na tela de pesquisa global
  let input = document.getElementById('input-busca');
  if (input && input.value.trim() !== '') {
    buscarProdutos();
  }
}

function atualizarCoracoesFavoritos() {
  let favoritos = JSON.parse(localStorage.getItem('favoritosOusi')) || [];
  let botoesFav = document.getElementsByClassName('btn-fav');

  for (let i = 0; i < botoesFav.length; i++) {
    let card = botoesFav[i].closest('.card-produto');
    if (card) {
      let titulo = card.querySelector('h4');
      if (titulo) {
        let jaFavoritado = favoritos.some(item => item.nome === titulo.innerText.trim());
        botoesFav[i].innerText = jaFavoritado ? '♥' : '♡';
      }
    }
  }
}

// =======================================================
// 5. BUSCA GLOBAL EM TODO O SITE (FUNCIONA EM QUALQUER PÁGINA)
// =======================================================
function removerAcentos(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function buscarProdutos() {
  let input = document.getElementById('input-busca');
  if (!input) return;

  let textoOriginal = input.value.trim();
  let texto = removerAcentos(textoOriginal);

  let painelBusca = document.getElementById('painel-busca-global');
  let header = document.querySelector('header');

  if (!painelBusca && header) {
    painelBusca = document.createElement('section');
    painelBusca.id = 'painel-busca-global';
    painelBusca.className = 'container';
    painelBusca.style.display = 'none';
    header.insertAdjacentElement('afterend', painelBusca);
  }

  let elementosPagina = document.querySelectorAll('body > section:not(#painel-busca-global), body > .titulo-secao');

  if (texto === '') {
    if (painelBusca) painelBusca.style.display = 'none';
    elementosPagina.forEach(el => {
      el.style.display = '';
    });
    return;
  }

  elementosPagina.forEach(el => {
    el.style.display = 'none';
  });

  let resultados = CATALOGO_COMPLETO.filter(prod => {
    let alvo = removerAcentos(prod.nome + ' ' + prod.etiqueta + ' ' + prod.categoria);
    return alvo.includes(texto);
  });

  let favoritos = JSON.parse(localStorage.getItem('favoritosOusi')) || [];

  let html = `
    <div class="titulo-secao" style="margin-top: 20px;">
      <small>PESQUISA EM TODO O SITE</small>
      <h2>Resultados para "${textoOriginal}" (${resultados.length})</h2>
      <button onclick="limparBusca()" class="btn-contorno" style="width: auto; margin-top: 10px; padding: 6px 18px;">✕ Fechar busca e voltar</button>
    </div>
  `;

  if (resultados.length === 0) {
    html += `
      <div class="caixa-branca" style="text-align: center; padding: 40px 20px;">
        <p style="color: #9F0820; font-weight: bold; font-size: 18px;">Nenhuma peça encontrada para "${textoOriginal}" ✿</p>
        <p style="color: #666; margin-top: 8px; font-size: 14px;">Tente buscar por palavras como: <strong>vestido, conjunto, boné, bolsa, ursinho, moletom, body, sapatilha</strong>.</p>
      </div>
    `;
  } else {
    html += '<div class="grade-produtos">';
    resultados.forEach((prod, idx) => {
      let idSelect = 'busca-tam-' + idx;
      let jaFav = favoritos.some(f => f.nome === prod.nome) ? '♥' : '♡';
      let nomeEscapado = prod.nome.replace(/"/g, '&quot;').replace(/'/g, "\\'");
      let opcoesTam = prod.tamanhos.map(t => `<option value="${t}">Tamanho: ${t}</option>`).join('');

      html += `
        <div class="card-produto">
          <button class="btn-fav" onclick="favoritarProduto('${nomeEscapado}', ${prod.preco}, '${prod.imagem}')">${jaFav}</button>
          <div>
            <div class="espaco-foto-produto">
              <img src="${prod.imagem}" alt="${prod.nome}" onerror="this.outerHTML='Espaço foto:<br>${prod.imagem}'">
            </div>
            <span class="etiqueta ${prod.corEtiqueta}">${prod.categoria} · ${prod.etiqueta}</span>
            <h4>${prod.nome}</h4>
            <p class="preco">R$ ${prod.preco.toFixed(2).replace('.', ',')}</p>
            <p class="parcela">${prod.parcela}</p>
          </div>
          <div>
            <select id="${idSelect}" class="select-tamanho">
              ${opcoesTam}
            </select>
            <button class="btn-contorno" onclick="adicionarCarrinho('${nomeEscapado}', ${prod.preco}, '${prod.imagem}', '${idSelect}')">+ Adicionar ao carrinho</button>
          </div>
        </div>
      `;
    });
    html += '</div>';
  }

  painelBusca.innerHTML = html;
  painelBusca.style.display = 'block';
}

function limparBusca() {
  let input = document.getElementById('input-busca');
  if (input) {
    input.value = '';
    buscarProdutos();
  }
}

// =======================================================
// 6. EXECUTA AO ABRIR QUALQUER PÁGINA
// =======================================================
window.onload = function() {
  atualizarContadores();
};

// =======================================================
// 6. AVALIAÇÕES / DEPOIMENTOS DOS CLIENTES (INDEX)
// =======================================================
function adicionarDepoimento(event) {
  event.preventDefault();

  let lista = document.getElementById('lista-depoimentos');
  let inputNome = document.getElementById('dep-nome');
  let inputEstrelas = document.getElementById('dep-estrelas');
  let inputTexto = document.getElementById('dep-texto');

  if (!lista || !inputNome || !inputTexto) return;

  let nome = inputNome.value.trim();
  let estrelas = inputEstrelas ? inputEstrelas.value : '★★★★★';
  let texto = inputTexto.value.trim();

  if (!nome || !texto) return;

  // Cria o novo card direto na tela (sem salvar no localStorage)
  let card = document.createElement('div');
  card.className = 'card-depoimento';
  card.innerHTML = `
    <p style="color: #e5a93c;">${estrelas}</p>
    <p>"${texto}"</p>
    <br><strong>${nome}</strong>
  `;

  lista.appendChild(card);

  // Limpa os campos do formulário
  inputNome.value = '';
  inputTexto.value = '';
}