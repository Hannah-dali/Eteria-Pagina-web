// Plugin de validación para el formulario de contacto
// Usa JustValidate (CDN) y dispara el submit existente si la validación pasa
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('formularioContacto');
  if (!form) return;

  // Comprobar que JustValidate esté cargado
  if (typeof JustValidate === 'undefined') {
    console.warn('JustValidate no está disponible. Asegúrate de incluir la librería antes de este script.');
    return;
  }

  var validation = new JustValidate('#formularioContacto', {
    errorFieldCssClass: 'is-invalid',
    errorLabelCssClass: 'just-validate-error',
    focusInvalidField: true,
    lockForm: true,
  });

  validation
    .addField('#nombre', [
      { rule: 'required', errorMessage: 'Por favor ingresa tu nombre' },
      { rule: 'minLength', value: 2, errorMessage: 'Mínimo 2 caracteres' }
    ])
    .addField('#apellido', [
      { rule: 'required', errorMessage: 'Por favor ingresa tu apellido' },
      { rule: 'minLength', value: 2, errorMessage: 'Mínimo 2 caracteres' }
    ])
    .addField('#telefono', [
      { rule: 'required', errorMessage: 'Por favor ingresa tu teléfono' },
      { rule: 'minLength', value: 7, errorMessage: 'Número demasiado corto' },
      { rule: 'maxLength', value: 15, errorMessage: 'Número demasiado largo' }
    ])
    .addField('#correo', [
      { rule: 'required', errorMessage: 'Por favor ingresa tu email' },
      { rule: 'email', errorMessage: 'Ingresa un email válido' }
    ])
    .addField('#mensaje', [
      { rule: 'required', errorMessage: 'Por favor escribe un mensaje' },
      { rule: 'minLength', value: 10, errorMessage: 'El mensaje debe tener al menos 10 caracteres' }
    ])
    .onSuccess(function (event) {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });

});
