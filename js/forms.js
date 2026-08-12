/* ==========================================================================
   CAFELAB COLOMBIA - FORM VALIDATION & SIMULATION ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFormValidation('contactForm');
  initFormValidation('pqrsForm');
});

function initFormValidation(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Clear previous error states
    const inputs = form.querySelectorAll('.form-control, .form-check-input');
    inputs.forEach(input => {
      input.classList.remove('is-invalid');
    });

    // Validate Required text & email fields
    const requiredInputs = form.querySelectorAll('[required]');
    requiredInputs.forEach(input => {
      if (input.type === 'checkbox') {
        if (!input.checked) {
          isValid = false;
          input.classList.add('is-invalid');
        }
      } else if (!input.value.trim()) {
        isValid = false;
        input.classList.add('is-invalid');
      } else if (input.type === 'email' && !validateEmail(input.value.trim())) {
        isValid = false;
        input.classList.add('is-invalid');
      }
    });

    if (isValid) {
      // Simulate API submission delay
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Enviar';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="spinner" width="20px" height="20px" viewBox="0 0 66 66" xmlns="http://www.w3.org/2000/svg" style="animation: spin 1s linear infinite; margin-right:8px;">
            <circle fill="none" stroke-width="6" stroke-linecap="round" cx="33" cy="33" r="30" stroke="#FFF"></circle>
          </svg> Procesando...
        `;
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }

        const radicadoId = 'RAD-' + Math.floor(100000 + Math.random() * 900000);
        showSubmissionSuccessModal(formId === 'pqrsForm' ? 'PQRS' : 'Contacto', radicadoId);
        form.reset();
      }, 1200);
    } else {
      showToast('Por favor diligencie todos los campos requeridos correctamente.', 'warning');
    }
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showToast(message, type = 'info') {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
      <path d="M12 8V12M12 16H12.01" />
    </svg>
    <span>${message}</span>
  `;

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

function showSubmissionSuccessModal(type, radicadoId) {
  let modalOverlay = document.getElementById('submissionModal');
  if (!modalOverlay) {
    modalOverlay = document.createElement('div');
    modalOverlay.id = 'submissionModal';
    modalOverlay.className = 'modal-overlay';
    document.body.appendChild(modalOverlay);
  }

  modalOverlay.innerHTML = `
    <div class="modal-content text-center" style="text-align: center;">
      <button class="modal-close-btn" onclick="closeSubmissionModal()">&times;</button>
      <div style="width: 70px; height: 70px; background-color: var(--clr-leaf-light); color: var(--clr-leaf-green); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem auto;">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <h3 style="font-size: 1.6rem; color: var(--clr-espresso); margin-bottom: 0.5rem;">¡Solicitud de ${type} Registrada!</h3>
      <p style="color: var(--clr-muted); margin-bottom: 1.5rem;">Hemos recibido su comunicación correctamente. El equipo institucional de <strong>CafeLab Colombia (IEM Montessori)</strong> dará respuesta a su solicitud dentro de los plazos establecidos.</p>
      
      <div style="background-color: var(--clr-cream-card); padding: 1rem; border-radius: var(--radius-md); font-family: var(--ff-heading); font-weight: 700; color: var(--clr-terracotta); font-size: 1.1rem; margin-bottom: 1.8rem;">
        Número de Radicado: <span style="color: var(--clr-espresso);">${radicadoId}</span>
      </div>

      <button class="btn btn-primary" onclick="closeSubmissionModal()">Aceptar y Cerrar</button>
    </div>
  `;

  modalOverlay.classList.add('is-open');
}

function closeSubmissionModal() {
  const modalOverlay = document.getElementById('submissionModal');
  if (modalOverlay) {
    modalOverlay.classList.remove('is-open');
  }
}
