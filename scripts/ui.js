
function showCard(cardId) {
    // Hide both first
    document.getElementById('encryptCard').style.display = 'none';
    document.getElementById('decryptCard').style.display = 'none';

    // Show the selected card
    document.getElementById(cardId).style.display = 'flex';
}
