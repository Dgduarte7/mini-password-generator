# Password Generator

Gerador de senhas com tamanho ajustável, escolha de tipos de caractere e botão para copiar.

**[▶ Ver ao vivo](https://dgduarte7.github.io/mini-password-generator/)**

## Como funciona
Os tipos marcados (minúsculas, maiúsculas, números e símbolos) entram numa lista. A senha é montada alternando um caractere de cada tipo, sorteado pela tabela ASCII, até o tamanho escolhido. O botão de copiar usa a Clipboard API.

## O que pratiquei
- Leitura de inputs (`checked`, `value`)
- Geração de caracteres com `Math.random` e `String.fromCharCode`
- Objeto de funções para escolher o sorteio de cada tipo
- Clipboard API (`navigator.clipboard.writeText`)

## Tecnologias
HTML5 · CSS3 · JavaScript (sem bibliotecas)

## Estrutura
```
index.html   estrutura da página
style.css    visual e animações
script.js    interação (comentado linha a linha)
```

## Como rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Créditos
Exercício feito a partir do curso **50 Projects in 50 Days** (Brad Traversy e Florin Pop), com comentários e anotações em português.

---
Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)
