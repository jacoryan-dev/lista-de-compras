# Lista de Compras com TypeScript

Uma aplicação web simples para gerenciar listas de compras, desenvolvida com TypeScript e Bootstrap como parte dos cursos e desafios da Alura.

## 📋 Sobre o Projeto

Esta aplicação permite aos usuários criar e gerenciar uma lista de compras interativa, com funcionalidades de adicionar, editar e persistir itens usando LocalStorage do navegador.

## ✨ Funcionalidades

- ✅ Adicionar novos itens à lista
- ✏️ Editar itens existentes (duplo clique no item)
- 💾 Persistência de dados com LocalStorage
- 🎨 Interface responsiva com Bootstrap
- 🔒 Tipagem segura com TypeScript

## 🛠️ Tecnologias Utilizadas

![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Bootstrap](https://img.shields.io/badge/bootstrap-%237952B3.svg?style=for-the-badge&logo=bootstrap&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

- **TypeScript** - Linguagem principal
- **HTML5** - Estrutura da página
- **CSS3** - Estilização (via Bootstrap)
- **Bootstrap 4.3.1** - Framework CSS
- **LocalStorage** - Armazenamento local dos dados

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js instalado
- TypeScript compilador (`tsc`)

### Passos para execução

1. **Clone ou baixe o projeto**

   ```bash
   cd lista-de-compras
   ```

2. **Compile o TypeScript**

   ```bash
   tsc
   ```

   Isso irá gerar o arquivo `app.js` a partir do `app.ts`

3. **Abra o arquivo HTML**
   - Abra o arquivo `index.html` diretamente no navegador
   - Ou use um servidor local como Live Server do VS Code

## 📁 Estrutura do Projeto

```
lista-de-compras/
├── app.ts              # Código TypeScript principal
├── app.js              # Código JavaScript compilado
├── index.html          # Página principal
├── package.json        # Configurações do projeto
├── tsconfig.json       # Configurações do TypeScript
└── README.md           # Este arquivo
```

## 🔧 Configuração do TypeScript

O projeto está configurado com as seguintes opções no `tsconfig.json`:

- **Target**: ES2015 (para suporte a métodos como `Array.find()`)
- **Module**: CommonJS
- **Lib**: ES2015 + DOM (para manipulação do DOM)
- **Include**: Todos os arquivos `.ts`
- **Exclude**: `node_modules`

## 💡 Como Usar

1. **Adicionar Item**: Digite o nome do item no campo de texto e clique em "Adicionar ao carrinho"
2. **Editar Item**: Dê duplo clique no item da lista para editá-lo
3. **Persistência**: Os itens são automaticamente salvos no LocalStorage do navegador

## 🎯 Conceitos Aprendidos

- Tipagem com interfaces TypeScript
- Manipulação do DOM com TypeScript
- LocalStorage para persistência de dados
- Event listeners e manipulação de eventos
- Funções de array modernas (filter, find, forEach)
- Prevenção de comportamento padrão de formulários

## 📚 Estrutura do Código

### Interface

```typescript
interface Item {
  id: string;
  nome: string;
}
```

### Principais Funções

- `carregarItens()`: Recupera itens do LocalStorage
- `salvarItens()`: Salva itens no LocalStorage
- `adicionarItem()`: Adiciona novo item à lista
- `editarItem()`: Edita item existente
- `renderizarItens()`: Atualiza a interface visual

## 🔍 Possíveis Melhorias

- [ ] Adicionar funcionalidade de remoção de itens
- [ ] Implementar drag & drop para reordenar itens
- [ ] Adicionar categorias para os itens
- [ ] Implementar busca/filtro de itens
- [ ] Adicionar modo escuro
- [ ] Validação mais robusta de entrada

## 📝 Licença

Este projeto foi desenvolvido como parte dos estudos na Alura e está disponível para fins de aprendizado.

---
