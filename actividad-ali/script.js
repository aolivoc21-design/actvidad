// 1) Correo institucional
const reCurnVirtual = /^[a-z]+[0-9]{1,2}@curnvirtual\.edu\.co$/;
const reCurn = /^[aeiou](?:[A-Za-z]+(?:[._][A-Za-z]+)+)@curn\.edu\.co$/;

function checkEmail() {
  const v = document.getElementById('email').value.trim();
  const msg = document.getElementById('emailMsg');
  if (reCurnVirtual.test(v)) {
    msg.innerHTML = '<span class="ok">Válido — curnvirtual.edu.co</span>';
  } else if (reCurn.test(v)) {
    msg.innerHTML = '<span class="ok">Válido — curn.edu.co</span>';
  } else {
    msg.innerHTML = '<span class="err">Inválido — no cumple reglas</span>';
  }
}

// 2) Hexadecimal (# + 3 o 6 dígitos hex)
const reHex = /^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
function checkHex() {
  const v = document.getElementById('hex').value.trim();
  const msg = document.getElementById('hexMsg');
  if (reHex.test(v)) {
    msg.innerHTML = '<span class="ok">Válido — hexadecimal correcto</span>';
  } else {
    msg.innerHTML = '<span class="err">Inválido — formato incorrecto</span>';
  }
}

// 3) Decimal con coma (0,0 a 5,0)
const reDecimal = /^(?:[0-4],[0-9]|5,0)$/;
function checkDecimal() {
  const v = document.getElementById('decimal').value.trim();
  const msg = document.getElementById('decMsg');
  if (reDecimal.test(v)) {
    msg.innerHTML = '<span class="ok">Válido — número dentro del rango</span>';
  } else {
    msg.innerHTML = '<span class="err">Inválido — debe ser 0,0 a 5,0</span>';
  }
}

// Permitir Enter para validar
document.querySelectorAll('input[type=text]').forEach(input => {
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      if (input.id === 'email') checkEmail();
      else if (input.id === 'hex') checkHex();
      else if (input.id === 'decimal') checkDecimal();
    }
  });
});
