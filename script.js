function mostrarConteudo(pagina) {
  conteudoPrinc1 = document.querySelector(".box-itens")
  conteudoPrinc2 = document.querySelector(".two-tables")
  conteudoVendas = document.querySelector(".conteudoVendas")
  conteudoProdutos = document.querySelector(".conteudoProducts ")
  buttonVenda = document.getElementById("button-venda")
  conteudoPrinc1 = document.querySelector(".box-itens")
  conteudoPrinc2 = document.querySelector(".two-tables")
  conteudoVendas = document.querySelector(".conteudoVendas")
  conteudoProdutos = document.querySelector(".conteudoProducts ")
  conteudoClient = document.querySelector(".conteudoClient")
  buttonDash = document.getElementById("item active")


  if (pagina === "vendas") {
    conteudoPrinc1.style.display = "none"
    conteudoPrinc2.style.display = "none"
    conteudoVendas.style.display = "block"
    conteudoProdutos.style.display = "none"
    conteudoClient.style.display = "none"

    buttonVenda.classList.add("active")
    buttonDash.classList.remove("active")


    if (pagina === "dashboard") {
      conteudoVendas.style.display = "none"
      conteudoPrinc1.style.display = "none"
      conteudoPrinc2.style.display = "none"
      conteudoProdutos.style.display = "none"
      conteudoClient.style.display = "none"


    }
  }

}

function mostrarConteudoDashboard(pagina) {
  conteudoPrinc1 = document.querySelector(".box-itens")
  conteudoPrinc2 = document.querySelector(".two-tables")
  conteudoVendas = document.querySelector(".conteudoVendas")

  if (pagina === "dashboard") {
    conteudoVendas.style.display = "none"
    conteudoPrinc1.style.display = "flex"
    conteudoPrinc2.style.display = "block"
    conteudoProdutos.style.display = "none"
  }
}

function mostrarConteudoProducts(pagina) {
  conteudoPrinc1 = document.querySelector(".box-itens")
  conteudoPrinc2 = document.querySelector(".two-tables")
  conteudoVendas = document.querySelector(".conteudoVendas")
  conteudoProdutos = document.querySelector(".conteudoProducts ")

  if (pagina === "products") {
    conteudoVendas.style.display = "none"
    conteudoPrinc1.style.display = "none"
    conteudoPrinc2.style.display = "none"
    conteudoProdutos.style.display = "block"
  } if (pagina === "products") {

  }
}

function mostrarConteudoClients(pagina) {
  conteudoPrinc1 = document.querySelector(".box-itens")
  conteudoPrinc2 = document.querySelector(".two-tables")
  conteudoVendas = document.querySelector(".conteudoVendas")
  conteudoProdutos = document.querySelector(".conteudoProducts ")
  conteudoClient = document.querySelector(".conteudoClient")

  if (pagina === "clients") {
    conteudoVendas.style.display = "none"
    conteudoPrinc1.style.display = "none"
    conteudoPrinc2.style.display = "none"
    conteudoProdutos.style.display = "none"
    conteudoClient.style.display = "block"
  }
}

function alertProduct() {
  alert("Produto Cadastrado")
}

