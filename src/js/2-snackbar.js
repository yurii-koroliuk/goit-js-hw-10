import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const refs = {
  form: document.querySelector('.form'),
  delayInput: document.querySelector('input[name="delay"]'),
  stateRadios: document.querySelectorAll('input[name="state"]'),
};

refs.form.addEventListener('submit', onFormSubmit);

function onFormSubmit(event) {
  event.preventDefault();

  const delayValue = refs.delayInput.value;
  const selectedRadio = [...refs.stateRadios].find(radio => radio.checked);

  if (!selectedRadio) {
    iziToast.warning({
      title: 'Warning',
      message: 'Please select a promise state',
    });
    return;
  }

  const stateValue = selectedRadio.value;
  const delay = Number(delayValue);

  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      stateValue === 'fulfilled' ? resolve(delay) : reject(delay);
    }, delay);
  });

  promise
    .then(delay => {
      iziToast.success({
        title: 'Ok',
        message: `✅ Fulfilled promise in ${delay}ms`,
      });
    })
    .catch(delay => {
      iziToast.error({
        title: 'Error',
        message: `❌ Rejected promise in ${delay}ms`,
      });
    });
}
