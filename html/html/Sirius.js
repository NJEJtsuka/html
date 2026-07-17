/*
    OBJETIVO DESTE FICHEIRO:
    A página Sirius.html mostra DOIS personagens (Sirius e Orion) sem
    precisar de duas páginas HTML separadas. Este script guarda os dados
    de cada forma num objeto (forms) e, quando se clica no botão, troca
    o texto e as imagens da página consoante a forma atual.
*/

// Objeto com toda a informação de cada personagem (nome, descrição,
// texto da passiva, texto do botão e as 4 habilidades com imagem/nome/desc).
const forms = {
    sirius: {
        name: "Sirius",
        desc: "Sirius é um caçador estelar que canaliza a energia das constelações para devastar os seus inimigos.",
        passiveDesc: "Sirius absorve luz estelar, regenerando energia em combate.",
        btnLabel: "Alternar para Orion",
        abilities: [
            {
                img: "Imag/1 Sirius.png",
                alt: "Stellar Ray",
                name: "Stellar Ray",
                desc: "Dispara um raio de energia estelar concentrada."
            },
            {
                img: "Imag/2 Sirius.png",
                alt: "Orion Strike",
                name: "Orion Strike",
                desc: "Invoca o poder de Orion num golpe devastador."
            },
            {
                img: "Imag/3 Sirius.png",
                alt: "Constellation",
                name: "Constellation",
                desc: "Desenha uma constelação que danifica inimigos na área."
            },
            {
                img: "Imag/4 duplo.png",
                alt: "Supernova",
                name: "Supernova",
                desc: "Liberta uma explosão estelar que atinge todos os alvos próximos."
            }
        ]
    },
    orion: {
        name: "Orion",
        desc: "Orion é um caçador estelar que canaliza a energia das constelações para devastar os seus inimigos.",
                        passiveDesc: "Orion move-se silenciosamente, aumentando o dano do próximo ataque.",
        btnLabel: "Alternar para Sirius",
        abilities: [
            {
                img: "Imag/1 Orion.png",
                alt: "Hunter's Mark",
                name: "Hunter's Mark",
                desc: "Marca um inimigo, revelando a sua posição e aumentando o dano recebido."
            },
            {
                img: "Imag/2 Orion.png",
                alt: "Nebula Burst",
                name: "Nebula Burst",
                desc: "Liberta uma explosão de névoa cósmica que cega e danifica inimigos."
            },
            {
                img: "Imag/3 Orion.png",
                alt: "Cosmic Arrow",
                name: "Cosmic Arrow",
                desc: "Dispara uma flecha de energia que atravessa múltiplos alvos."
            },
            {
                img: "Imag/4 duplo.png",
                alt: "Twin Stars",
                name: "Twin Stars",
                desc: "Sirius e Orion unem forças num ataque devastador em conjunto."
            }
        ]
    }
};

// Guarda qual é a forma atualmente visível na página. Começa em "sirius".
let currentForm = "sirius";

// Vai buscar ao HTML (pelos IDs) os elementos que vamos precisar de alterar.
const passive = document.getElementById("passive");
const abilitiesGrid = document.getElementById("abilitiesGrid");
const charName = document.getElementById("charName");
const charDesc = document.getElementById("charDesc");
const swapBtn = document.getElementById("swapBtn");

// Função principal: recebe "sirius" ou "orion" e atualiza TODO o
// conteúdo visível da página com os dados desse personagem.
function applyForm(formKey) {
    const form = forms[formKey];

    charName.textContent = form.name;
    charDesc.textContent = form.desc;

    passive.dataset.desc = form.passiveDesc;
    swapBtn.textContent = form.btnLabel;

    const slots = abilitiesGrid.querySelectorAll(".ability-slot");

    // Percorre as 4 habilidades do formulário atual e substitui,
    // slot a slot, a imagem, o texto do tooltip e o nome mostrado.
    form.abilities.forEach((ability, i) => {
        const slot = slots[i];
        const img = slot.querySelector(".ability-icon");

        slot.dataset.desc = ability.desc;
        img.src = ability.img;
        img.alt = ability.alt;
        slot.querySelector(".ability-name").textContent = ability.name;
    });
}

// Ouve o clique no botão. Sempre que se clica, troca a forma atual
// e chama applyForm() para atualizar o ecrã.
swapBtn.addEventListener("click", () => {
    currentForm = currentForm === "sirius" ? "orion" : "sirius";
    applyForm(currentForm);
});