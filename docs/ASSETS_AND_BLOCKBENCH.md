# Assets 2D/3D e Blockbench

## Estrutura padrão

```text
public/
  assets/
    skins/                 # atlas UV 2D de personagens
    models/
      blockbench/          # projetos nativos .bbmodel
    textures/
      world/               # materiais de ambiente e superfícies
    ui/                    # ícones, fundos e artes de interface
  textures/                # assets legados; manter durante a migração
docs/
  ASSETS_AND_BLOCKBENCH.md
  GAME_DESIGN_PHILOSOPHY.md
```

Não misture modelos 3D com skins. Skins são imagens UV; modelos são geometria editável; materiais de mundo são texturas reutilizáveis; artes de UI pertencem à interface.

## Escala

O importador converte 16 unidades Blockbench em 1 metro no mundo.

- Célula de sala: 128 × 128 unidades (8 × 8 m).
- Altura entre pisos: 67,2 unidades (4,2 m).
- Origem: mantenha props próximos de X/Z = 0 e com a base em Y = 0 quando fizer sentido.
- Nomeie elementos por função: `Frame_Left`, `Door_Leaf`, `Screen_Glow`, `Handle`.

## Arquivos .bbmodel

Os modelos em `public/assets/models/blockbench/` são projetos Blockbench em JSON com `meta.format_version` e `meta.model_format` declarados. A versão do formato deve ser escolhida conscientemente para o Blockbench instalado.

Regras:
- separe o modelo em cubos com nomes semânticos;
- agrupe partes por função;
- defina pivôs de rotação em unidades Blockbench;
- mantenha UVs e resolução consistentes quando usar texturas;
- use a paleta de material da engine para assets sem textura;
- abra os arquivos no Blockbench antes de publicar coleções maiores.

O importador da engine cobre cubos, cores de paleta e rotações/pivôs, além de OBJ e FBX. Ele não reproduz todos os recursos avançados do Blockbench: animações, rigs, meshes e texturas por face precisam de suporte específico antes de serem usados no runtime.

## Skins UV

Os atlas em `public/assets/skins/` têm 1024 × 1024 px e usam uma grade 8 × 8; cada célula mede 128 × 128 px. A ordem das faces é mantida por `createChibiCharacter.ts`:

- linha 0: faces laterais/traseira/superior/inferior da cabeça e orelhas;
- linha 1: torso;
- linhas 2 e 3: braços;
- linha 4: calças;
- linha 5: botas;
- linha 6: mochila/equipamento;
- linha 7: acessórios e detalhes do uniforme.

As expressões faciais continuam em `public/textures/expr_*.png` para preservar o caminho já validado pelo jogo.

## Checklist de publicação

- [ ] arquivo na pasta correta, com nome descritivo;
- [ ] dimensões e proporção UV documentadas;
- [ ] modelo aberto no Blockbench, quando for `.bbmodel`;
- [ ] escala compatível com 16 unidades por metro;
- [ ] atlas sem detalhes importantes cruzando limites de célula;
- [ ] nenhum asset legado removido sem atualizar seus consumidores;
- [ ] teste visual realizado no jogo ou no editor.
