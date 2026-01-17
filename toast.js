function showToast(message,time,loader=false) {

    const oldToast = document.getElementById('customToast');
    if (oldToast) oldToast.remove();

    const toastDiv = document.createElement('div');
    toastDiv.id = 'customToast';
    toastDiv.innerHTML = `
    <div class="position-fixed top-50 start-50 translate-middle" style="z-index:9999;">
      <div class="toast show align-items-center text-bg-primary border-0" role="alert" aria-live="assertive" aria-atomic="true" style="min-width: 250px;">
        <div class="d-flex flex-column align-items-center p-3">
        ${loader ? `<div class="spinner-border text-light mb-2" role="status" style="width: 2rem; height: 2rem;">
              <span class="visually-hidden">Cargando...</span>
            </div>` : ''}
          <div class="toast-body text-center fw-bold">
            ${message}
          </div>
        </div>
      </div>
    </div>
    `;
    document.body.appendChild(toastDiv);

    setTimeout(() => {
        toastDiv.remove();
    }, time || 1500);
}