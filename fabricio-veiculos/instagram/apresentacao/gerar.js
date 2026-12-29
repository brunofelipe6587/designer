// Apresentação para o cliente (bio, layouts e textos prontos), 1080x1350 por slide.
// Uso: node apresentacao/gerar.js  ->  ../out/instagram/apresentacao/
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const R = path.join(__dirname, '..', '..');
const f = (p) => 'file://' + path.join(R, p);
const OUT = path.join(R, 'out', 'instagram', 'apresentacao');
fs.mkdirSync(OUT, { recursive: true });
const D = (n) => f(`out/instagram/destaques/Destaque_${n}.png`);
const POST = { disp: f('out/instagram/disponivel_parati.jpg'), vend: f('out/instagram/vendido_onix_plus.jpg'), prova: f('out/instagram/prova_social_onix_plus_v2_manchete.jpg') };

const BIO = `🚗 Seminovos em Juazeiro do Norte - CE
🔄 Venda • Troca • Financiamento
✨ Realizando seu sonho sobre rodas!
📲 Fale no WhatsApp 👇`;

const SLIDES = [
  ['1_Bio_e_destaques', { tipo: 'bio', avatar: f('out/identidade/Fabricio_Perfil_Logo_2160x2160.png'), bio: BIO,
    destaques: [[D('1_Estoque'), 'Estoque'], [D('2_Clientes_e_Vendidos'), 'Clientes'], [D('3_Financie_e_Troca'), 'Pagamento'], [D('4_Onde_estamos'), 'Endereço'], [D('5_Contato'), 'Contato']],
    grade: [POST.prova, POST.disp, POST.vend] }],
  ['2_Novos_layouts', { tipo: 'layouts', itens: [
    [POST.disp, 'Disponível', 'Foto do carro com modelo, valor e ano na faixa da marca'],
    [POST.vend, 'Vendido', 'Carimbo de vendido e parabéns ao novo dono'],
    [POST.prova, 'Prova social', 'Cliente recebendo o carro: post fixado do perfil'],
  ], stories: [
    [f('out/instagram/contato_story.jpg'), 'Contato', 'Arte do destaque Contato: WhatsApp e Instagram'],
    [f('out/instagram/localizacao_story.jpg'), 'Endereço', 'Arte do destaque Endereço, com a localização da loja'],
  ] }],
  ['3_Texto_disponivel', { tipo: 'texto', titulo: 'Carro <b>disponível</b>', sub: 'Exemplo com a Parati. Para outro carro, troque os dados.', img: POST.disp, lb: 'Post disponível', texto: `
🚗 VW Parati Comfortline 1.8 2006
📍 Fabrício Veículos, Juazeiro do Norte - CE

💰 R$ 26.990
💵 Entrada a partir de R$ 10 mil
🏷️ Oportunidade de repasse
🔄 Aceitamos seu carro na troca

📲 Chame no WhatsApp 88 99966-4337 e garanta a sua antes que alguém leve!

#fabricioveiculos #carrosnocariri #juazeirodonorte #seminovos #parati` }],
  ['4_Texto_vendido', { tipo: 'texto', titulo: 'Carro <b>vendido</b>', sub: 'Exemplo com o Onix Plus. Serve para qualquer carro vendido.', img: POST.vend, lb: 'Post vendido', texto: `
✅ VENDIDO!

O Onix Plus LTZ 2022 já tem novo dono. Parabéns pela conquista! 🎉🔑

Ficou de fora? Temos outras opções no estoque com entrada facilitada e aceitamos seu carro na troca.

📲 Chame no WhatsApp 88 99966-4337 e veja o que temos para você.
📍 Juazeiro do Norte - CE

#fabricioveiculos #vendido #clientefeliz #carrosnocariri` }],
  ['5_Texto_entrega', { tipo: 'texto', titulo: 'Entrega / <b>prova social</b>', sub: 'Para fotos de clientes recebendo o carro.', img: POST.prova, lb: 'Post prova social', texto: `
Por trás de cada sorriso tem uma história de luta, dedicação e conquista. 💙

Ter o próprio carro é independência, conforto para a família e um grande sonho realizado. E a Fabrício Veículos tem orgulho de fazer parte desses momentos!

Parabéns pelo seu Onix Plus! 🔑

E você, já imaginou como vai ser pegar a chave do seu carro novo? 👇

#clientefeliz #meucarro #realizacaodesonhos #fabricioveiculos` }],
  ['6_Texto_financiamento_troca', { tipo: 'texto', titulo: 'Financiamento <b>e troca</b>', sub: 'Para posts e stories sobre formas de pagamento.', img: D('3_Financie_e_Troca'), lb: 'Destaque Pagamento', texto: `
Seu carro novo pode estar mais perto do que você imagina. 🚗💙

✅ Financiamos com entrada facilitada
✅ Aceitamos seu carro na troca
✅ Atendimento rápido pelo WhatsApp

Mande uma mensagem com o carro que você quer e quanto tem de entrada que a gente monta a melhor condição para você.

📲 88 99966-4337
📍 Juazeiro do Norte - CE` }],
  ['7_Texto_nova_marca', { tipo: 'texto', titulo: 'Post da <b>nova marca</b>', sub: 'Para apresentar a identidade nova aos seguidores.', img: f('out/identidade/Fabricio_Perfil_Logo_Slogan_2160x2160.png'), lb: 'Nova identidade', texto: `
Nova cara, mesma vontade de realizar o seu sonho sobre rodas. 💙

A Fabrício Veículos se renovou para atender você ainda melhor aqui em Juazeiro do Norte e em todo o Cariri.

🔄 Venda • Troca • Financiamento
📲 WhatsApp 88 99966-4337
📍 Rua José Marrocos, 468, Salesianos, Juazeiro do Norte - CE

#fabricioveiculos #juazeirodonorte #cariri #seminovos` }],
];

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/opt/pw-browsers/chromium', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'slides.html'));
  for (const [nome, d] of SLIDES) {
    await p.evaluate((x) => window.render(x), d);
    const png = path.join(OUT, `${nome}_2x.png`);
    await p.screenshot({ path: png, clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1080:1350:flags=lanczos', '-q:v', '2', path.join(OUT, `${nome}.jpg`)]);
    fs.rmSync(png);
    console.log(nome);
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
