import {validateOrder} from './shared/order-validation.js';

const FIELD_ERROR_CLASS_NAME = 'field__input--error';
const ERROR_ELEMENT_SUFFIX = '-error';

const form = document.getElementById('order-form');
const submitButton = document.getElementById('order-submit');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();

    const formData = new FormData(form);
    const data = {
        ...Object.fromEntries(formData),
        extras: formData.getAll('extras')
    };

    const errors = validateOrder(data);
    if (Object.keys(errors).length) {
        showErrors(errors);
        return;
    }

    submitButton.disabled = true;
    try {
        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        const resBody = await res.json();

        if (res.status === 400)
            showErrors(resBody.errors);

        if (res.ok)
            window.location.href = `/order/${resBody.id}`;
    } catch (error) {
        console.error(error);
    } finally {
        submitButton.disabled = false;
    }
});

function showErrors(errors) {
    for (const [key, message] of Object.entries(errors)) {
        document.getElementById(key)?.classList.add(FIELD_ERROR_CLASS_NAME);
        const errorEl = document.getElementById(`${key}${ERROR_ELEMENT_SUFFIX}`);
        if (errorEl)
            errorEl.textContent = message;
    }
}

function clearErrors() {
    form.querySelectorAll(`.${FIELD_ERROR_CLASS_NAME}`).forEach(el => el.classList.remove(FIELD_ERROR_CLASS_NAME));
    form.querySelectorAll('.field__error-msg').forEach(el => el.textContent = '');
}
