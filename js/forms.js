document.querySelectorAll('form.needs-validation').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = form.querySelector('.form-msg');
    form.classList.add('was-validated');
    if (!form.checkValidity()) {
      msg.innerHTML = '<div class="alert alert-danger" role="alert"><i class="bi bi-exclamation-triangle"></i> Please fill in all required fields correctly.</div>';
      return;
    }
    msg.innerHTML = '<div class="alert alert-success" role="alert"><i class="bi bi-check-circle"></i> ' + form.dataset.success + '</div>';
    form.reset();
    form.classList.remove('was-validated');
  });
});
document.querySelectorAll('[data-society]').forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('joinSociety').value = btn.dataset.society;
  document.querySelector('#joinModal .form-msg').innerHTML = '';
}));
