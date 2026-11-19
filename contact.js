// Numéro international, sans « + » ni espaces, utilisé pour les demandes de devis.
const WHATSAPP_NUMBER = '237657946040';

const form = document.getElementById('quote-form');
const preview = document.getElementById('message-preview');
const messageText = document.getElementById('message-text');
const whatsappLink = document.getElementById('whatsapp-send');
const copyStatus = document.getElementById('copy-status');

document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('prepare').disabled = false;

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = ['name', 'location', 'description'];
  for (const name of fields) {
    const input = form.elements.namedItem(name);
    input.setCustomValidity(input.value.trim() ? '' : 'Veuillez renseigner ce champ.');
  }
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const value = name => String(values.get(name) || '').trim();
  const lines = [
    'Bonjour SOGEDED, je souhaite un devis pour l’assainissement de matériel.',
    '',
    `Nom : ${value('name')}`,
    ...(value('company') ? [`Entreprise : ${value('company')}`] : []),
    `Matériel : ${value('equipment')}`,
    `Lieu d’intervention : ${value('location')}`,
    '',
    'Description du besoin :',
    value('description')
  ];
  const message = lines.join('\n');
  messageText.textContent = message;
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  copyStatus.textContent = '';
  preview.hidden = false;
  document.getElementById('preview-title').focus();
});

form.addEventListener('input', event => {
  if (typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
  preview.hidden = true;
  whatsappLink.removeAttribute('href');
});

document.getElementById('copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(messageText.textContent);
    copyStatus.textContent = 'Message copié. Vous pouvez le coller dans votre conversation.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(messageText);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Sélectionnez « Copier » ou utilisez Ctrl+C (⌘C sur Mac) pour copier le message sélectionné.';
  }
});
