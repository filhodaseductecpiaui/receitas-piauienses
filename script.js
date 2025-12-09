const receitas = [
    {
        nome: "Maria Isabel",
        img: "https://s2-g1.glbimg.com/dLC4fLmGfSiJPL1cDXpi4S2sAtA=/0x0:1600x1067/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/z/p/EBk75eRVWcwBKJBvFvjw/foto-materia-4-arroz-maria-isabel-divulgacao.jpg",
        categoria: "arroz",
        ingredientes: [
            "2 xícaras de arroz",
            "300g de carne de sol desfiada",
            "1 cebola picada",
            "3 dentes de alho",
            "Cheiro-verde",
            "Azeite ou manteiga da terra"
        ],
        preparo: `
        1. Dessalgue e desfie a carne de sol.<br>
        2. Refogue cebola e alho na manteiga da terra.<br>
        3. Adicione a carne e frite bem.<br>
        4. Misture o arroz cru e mexa.<br>
        5. Cubra com água quente e cozinhe.<br>
        6. Finalize com cheiro-verde.`
    },

    {
        nome: "Panelada",
        img: "https://tudodelicious.com/wp-content/uploads/2024/07/489-102907-culinaria-cearense-panelada-cearense-foto-gustavo-sampaio-divulgacaogr-500x375.jpg",
        categoria: "paneladas",
        ingredientes: [
            "Bucho e tripa",
            "Alho e cebola",
            "Colorau",
            "Cheiro-verde",
            "Limão",
            "Pimenta e sal"
        ],
        preparo: `
        1. Lave bem as vísceras com limão.<br>
        2. Corte em pedaços e reserve.<br>
        3. Refogue alho, cebola e colorau.<br>
        4. Adicione as carnes e cubra com água.<br>
        5. Cozinhe até engrossar o caldo.<br>
        6. Finalize com cheiro-verde.`
    },

    {
        nome: "Paçoca de Carne de Sol",
        img: "https://www.sabornamesa.com.br/media/k2/items/cache/70e04ad4e4d7f82ec80a19b05e32be5a_XL.jpg",
        categoria: "tradicionais",
        ingredientes: [
            "300g de carne de sol",
            "Farinha de mandioca torrada",
            "Manteiga da terra"
        ],
        preparo: `
        1. Frite a carne de sol na manteiga.<br>
        2. Bata no pilão até desfiar bem.<br>
        3. Misture com farinha até formar a paçoca.`
    },

    {
        nome: "Capote (Galinha d’Angola)",
        img: "https://i.ytimg.com/vi/PDzgxcURA6A/sddefault.jpg",
        categoria: "tradicionais",
        ingredientes: [
            "1 capote",
            "Alho e cebola",
            "Cheiro-verde",
            "Colorau",
            "Pimenta-do-reino"
        ],
        preparo: `
        1. Tempere o capote e deixe descansar 1h.<br>
        2. Doure os pedaços na panela.<br>
        3. Cubra com água e cozinhe até amolecer.<br>
        4. Finalize com cheiro-verde.`
    },

    {
        nome: "Cuscuz com Manteiga da Terra",
        img: "https://i0.wp.com/espetinhodesucesso.com/wp-content/uploads/2024/10/Carne-de-sol-na-manteiga.jpg?resize=800%2C450&ssl=1",
        categoria: "cafe",
        ingredientes: [
            "2 xícaras de flocão",
            "Sal",
            "Manteiga da terra"
        ],
        preparo: `
        1. Hidrate o flocão com água e sal.<br>
        2. Cozinhe na cuscuzeira.<br>
        3. Despeje manteiga da terra quente por cima.`
    },

    /* ---------- NOVAS RECEITAS ---------- */

    {
        nome: "Sarapatel Piauiense",
        img: "https://s2-g1.glbimg.com/9LS3H7z1_jjZFlfYSO9cM-rFmSY=/0x0:1210x670/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2022/a/v/Vn5FADT0AGEsAAqMmBVA/whatsapp-image-2022-04-29-at-15.25.44.jpeg",
        categoria: "paneladas",
        ingredientes: [
            "Miúdos de porco",
            "Cebola e alho",
            "Colorau",
            "Vinagre",
            "Pimenta calabresa",
            "Cheiro-verde"
        ],
        preparo: `
        1. Cozinhe os miúdos e corte em cubos.<br>
        2. Refogue cebola, alho e colorau.<br>
        3. Adicione os miúdos e o caldo.<br>
        4. Tempere com pimenta e cheiro-verde.`
    },

    {
        nome: "Baião de Dois Piauiense",
        img: "https://static.wixstatic.com/media/0da566_70ed3bb69c0f4bf38919125b9608c99f.jpg/v1/fill/w_800,h_600,al_c,q_85/0da566_70ed3bb69c0f4bf38919125b9608c99f.jpg",
        categoria: "arroz",
        ingredientes: [
            "Feijão verde",
            "Arroz",
            "Queijo coalho",
            "Carne de sol",
            "Coentro",
            "Alho e cebola"
        ],
        preparo: `
        1. Cozinhe o feijão verde.<br>
        2. Refogue carne de sol, cebola e alho.<br>
        3. Adicione arroz e mexa bem.<br>
        4. Junte o feijão e misture.<br>
        5. Finalize com queijo coalho derretido e coentro.`
    },

    {
        nome: "Doce de Buriti",
        img: "https://i.ytimg.com/vi/jINhWsQ_dN0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAmWZRJZBYIEA5UamVLZzewNOrsZQ",
        categoria: "cafe",
        ingredientes: [
            "Polpa de buriti",
            "Açúcar",
            "Leite",
            "Creme de leite"
        ],
        preparo: `
        1. Extraia a polpa do buriti.<br>
        2. Misture com açúcar e leve ao fogo.<br>
        3. Acrescente leite e mexa até engrossar.<br>
        4. Finalize com creme de leite.`
    },

    {
        nome: "Mugunzá Doce",
        img: "https://www.entrepratosecopos.com.br/storage/receitas/imagem1_6464.jpg",
        categoria: "cafe",
        ingredientes: [
            "Milho branco",
            "Leite de coco",
            "Açúcar",
            "Cravo e canela"
        ],
        preparo: `
        1. Cozinhe o milho até amolecer.<br>
        2. Adicione leite de coco e açúcar.<br>
        3. Acrescente cravo e canela.<br>
        4. Cozinhe até engrossar.`
    },

    {
        nome: "Pirão de Peixe",
        img: "https://s02.video.glbimg.com/640x360/7219061.jpg",
        categoria: "tradicionais",
        ingredientes: [
            "Caldo de peixe",
            "Farinha de mandioca",
            "Cebola",
            "Coentro"
        ],
        preparo: `
        1. Aqueça o caldo de peixe.<br>
        2. Adicione farinha aos poucos, mexendo.<br>
        3. Cozinhe até engrossar.<br>
        4. Finalize com coentro.`
    },

    {
        nome: "Feijão Verde com Queijo Coalho",
        img: "https://s2-g1.glbimg.com/tzc0P7SJYLz7DT3SklVPCFZYhwY=/0x0:1152x864/600x0/smart/filters:gifv():strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/O/e/Hfg35lTIWMABw7EZB6Dw/whatsapp-image-2021-05-29-at-20.04.02.jpeg",
        categoria: "tradicionais",
        ingredientes: [
            "Feijão verde",
            "Queijo coalho",
            "Coentro",
            "Cebola"
        ],
        preparo: `
        1. Cozinhe o feijão verde.<br>
        2. Refogue cebola e adicione o feijão.<br>
        3. Acrescente queijo coalho derretido.<br>
        4. Misture com coentro.`
    },

    {
        nome: "Carneiro no Buraco",
        img: "https://i0.wp.com/trilhaselugares.com/wp-content/uploads/2016/11/carneiro-no-buraco.jpg?fit=960%2C640&ssl=1",
        categoria: "paneladas",
        ingredientes: [
            "Carneiro em pedaços",
            "Cebola",
            "Pimentão",
            "Alho",
            "Colorau",
            "Coentro"
        ],
        preparo: `
        1. Tempere o carneiro e deixe marinar.<br>
        2. Refogue os temperos e adicione a carne.<br>
        3. Cozinhe bem até ficar macio.<br>
        4. Finalize com coentro.`
    },

];

const lista = document.getElementById("lista");

receitas.forEach(r => {
    lista.innerHTML += `
        <div class="card" id="${r.categoria}">
            <img src="${r.img}">
            <h2>${r.nome}</h2>

            <p><strong>Ingredientes:</strong></p>
            <ul>
                ${r.ingredientes.map(item => `<li>${item}</li>`).join("")}
            </ul>

            <p><strong>Modo de preparo:</strong><br>${r.preparo}</p>
        </div>
    `;
});
