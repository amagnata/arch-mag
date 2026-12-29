# Atualizações do Arch Mag

Pacotes que o console baixa em Configurações > Sistema > Atualizar o Arch Mag. `novidades.json` diz qual é a versão mais nova e é assinado: o console recusa o que não confere com a assinatura.

Site: https://amagnata.github.io/arch-mag/

**3.3.17:** o relatório de diagnóstico sai completo mesmo se um comando travar. Testado só no console simulado.

**3.3.16:** traz o Fliperama 3D e um emulador de celular antigo. O Fliperama passou no console simulado. O emulador só foi conferido em partes: nenhum jogo de celular foi aberto nele ainda. Nada disso foi testado em um XF35H de verdade. Se algo falhar, use "Desfazer a última" na mesma tela da atualização.

O emulador de celular é o [FreeJ2ME-Plus](https://github.com/TASEmulators/freej2me-plus) (GPL-3.0, com os botões OK e 7 trocados) e usa o [OpenJDK 21 do Debian](https://snapshot.debian.org/package/openjdk-21/) (GPL-2.0 com Classpath Exception).

## Créditos

Os papéis de parede `carro_neon`, `carro_deserto`, `carro_garagem` e `carro_retro` usam o modelo [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept), © 2024 Darmstadt Graphics Group GmbH, modelo e texturas de Eric Chadwick, licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). As cores do carro e o cenário foram alterados.

Os papéis de parede da Coleção Vol. 1 e as músicas 11 a 20 (Arch Mag Soundtrack Vol. 1) são de amagnata, feitos com o ChatGPT para o Arch Mag, e não estão sob licença livre. As músicas 01 a 10 são CC0.

As outras licenças estão em `usr/share/archmag/LICENCAS.txt`, dentro do pacote.
