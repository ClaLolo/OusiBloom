// Atualiza os números de Favoritos e Carrinho lá em cima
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
  if (btnConta && usuario) {
    btnConta.innerText = '👤 Olá, ' + usuario.nome.split(' ')[0];
  }
}

// Adiciona ao Carrinho
function adicionarCarrinho(nome, preco, imagem, idSelectTamanho) {
  let tamanho = 'M';
  if (idSelectTamanho) {
    let select = document.getElementById(idSelectTamanho);
    if (select) tamanho = select.value;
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
  alert('Adicionado ao carrinho: ' + nome + ' (Tam: ' + tamanho + ')');
}

// Adiciona ou remove dos Favoritos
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
}

// Busca na página
function buscarProdutos() {
  let texto = document.getElementById('input-busca').value.toLowerCase();
  let cards = document.getElementsByClassName('card-produto');

  for (let i = 0; i < cards.length; i++) {
    let conteudo = cards[i].innerText.toLowerCase();
    cards[i].style.display = conteudo.includes(texto) ? 'flex' : 'none';
  }
}

window.onload = function() {
  atualizarContadores();
};