const form = document.querySelector('#offer-form');
const offer = form.elements.offer;
const message = form.elements.message;
const handoff = document.querySelector('#handoff');
const draft = document.querySelector('#draft');
const copyStatus = document.querySelector('#copy-status');

form.addEventListener('input', () => {
  handoff.hidden = true;
  message.setCustomValidity('');
  offer.setCustomValidity('');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const amount = offer.value.trim();
  const note = message.value.trim();

  if (amount && !/\d/.test(amount)) {
    offer.setCustomValidity('Include an amount and currency, or leave the offer blank.');
  }
  if (!amount && !note) {
    message.setCustomValidity('Enter an offer or write a message.');
  }
  if (!form.reportValidity()) return;

  const subject = amount ? 'Offer for funguylabs.com' : 'Inquiry about funguylabs.com';
  const lines = [
    'Name: ' + form.elements.namedItem('name').value.trim(),
    'Email: ' + form.elements.email.value.trim()
  ];
  if (amount) lines.push('Offer: ' + amount);
  if (note) lines.push('', note);

  const body = lines.join('\n').replaceAll('\n', '\r\n');
  const link = form.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  draft.value = subject + '\n\n' + body;
  draft.hidden = true;
  copyStatus.textContent = '';

  // Some email apps silently truncate long mailto links.
  const useEmailApp = link.length <= 1900;
  document.querySelector('#instructions').textContent = useEmailApp
    ? 'Press Send in your email app to finish. If it didn’t open, copy your message into a new email.'
    : 'This message is too long for an automatic email draft. Copy it into a new email.';
  handoff.hidden = false;
  handoff.focus();
  if (useEmailApp) window.location.href = link;
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draft.value);
    copyStatus.textContent = 'Copied. Paste the message into your email.';
  } catch {
    draft.hidden = false;
    draft.focus();
    draft.select();
    copyStatus.textContent = 'Copy the selected text and paste it into your email.';
  }
});
