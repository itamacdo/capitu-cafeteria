document.addEventListener('DOMContentLoaded', () => {
    const listItems = document.querySelectorAll('.book-list li');
    const overlay = document.getElementById('synopsis-overlay');
    const cardTitle = document.getElementById('card-title');
    const cardText = document.getElementById('card-text');
    const closeCard = document.getElementById('close-card');

    const synopses = {
        "dom-casmurro": "Bento Santiago tenta confirmar a suspeita de traição de Capitu, criando um enigma psicológico na literatura nacional.",
        "bras-cubas": "Um defunto autor narra suas memórias com ironia ácida sobre a elite brasileira do século XIX.",
        "o-cortico": "O retrato naturalista da vida em uma habitação coletiva no Rio de Janeiro e a influência do meio determinista.",
        "vidas-secas": "A jornada de uma família de retirantes no sertão nordestino, marcada pela escassez e limitação verbal.",
        "grande-sertao": "As batalhas existenciais e o amor impossível do jagunço Riobaldo no vasto sertão mineiro.",
        "hora-da-estrela": "A vida invisível de Macabéa, uma datilógrafa alagoana no Rio de Janeiro, sob a ótica de Rodrigo S.M.",
        "capitaes-da-areia": "O cotidiano e os laços de um grupo de meninos de rua em Salvador, explorando solidariedade e revolta.",
        "o-ateneu": "As memórias traumáticas de Sérgio sobre seu tempo de internato no colégio Ateneu.",
        "macunaima": "As aventuras místicas do herói sem nenhum caráter, sintetizando as contradições da identidade brasileira.",
        "policarpo": "O patriotismo ingênuo do Major Quaresma e sua tentativa de reforma nacional através do tupi-guarani.",
        "o-quinze": "A terrível seca de 1915 no Ceará e o sofrimento dos flagelados pelo clima e descaso político.",
        "tenda-dos-milagres": "O debate sobre o racismo científico e a valorização da miscigenação cultural na Bahia."
    };

    listItems.forEach(item => {
        item.addEventListener('click', () => {
            const key = item.getAttribute('data-book');
            const title = item.querySelector('strong').textContent;
            cardTitle.textContent = title;
            cardText.textContent = synopses[key];
            overlay.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });

    const close = () => {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    };

    closeCard.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
});