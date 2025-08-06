let mangas = [
    'sousou no frieren','frieren','frieren: beyond journeys end', 'solo leveling','solo','leveling','tbate','the beginning after the end'
]

document.querySelector('form').addEventListener('submit' ,function(e){
    e.preventDefault()
    let busca = document.getElementById('busca').value.toLowerCase();
    if (mangas.includes(busca)) {
        alert('temos o manga no site')
    } else {alert('nao temos o manga no site')}
})