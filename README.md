# Site do Arch Mag 3

Página de apresentação do Arch Mag 3, um sistema feito do zero para o console portátil XF35H, com base Debian 13 e menu próprio.

Criado por magmaster, do canal [Magnata SN](https://www.youtube.com/@magnatasn).

Este repositório guarda só o site. A versão de teste do sistema fica em [Releases](https://github.com/amagnata/arch-mag/releases).

O site fica no GitHub Pages, que não aceita cabeçalhos próprios. Por isso a proteção (Content-Security-Policy) está numa tag no começo do `index.html`: ela só libera arquivos do próprio site, as fontes do Google e a consulta ao GitHub, de onde o `app.js` lê a versão nova, as novidades e a imagem para baixar. Ao usar um endereço novo, inclua-o ali.
