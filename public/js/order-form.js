const FIELD_ERROR_CLASS_NAME = 'field__input--error';
const ERROR_ELEMENT_SUFFIX = '-error'

const form = document.getElementById('order-form');
const submitButton = document.getElementById('order-submit');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submitButton.disabled = true;

    try {
        form.querySelectorAll(`.${FIELD_ERROR_CLASS_NAME}`).forEach(el => el.classList.remove(FIELD_ERROR_CLASS_NAME));
        form.querySelectorAll('small').forEach(el => el.textContent = '')
//todo: add validation
        const formData = new FormData(form);
        const data = {
            ...Object.fromEntries(formData),
            extras: formData.getAll('extras')
        }
        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        const resBody = await res.json();
        if (res.status === 400) {
            Object.entries(resBody.errors).forEach(([key, message]) => {
                const inputEl = document.getElementById(key);
                const errorEl = document.getElementById(`${key}${ERROR_ELEMENT_SUFFIX}`);
                inputEl.classList.add(FIELD_ERROR_CLASS_NAME);
                errorEl.textContent = message;
            })
        }

        if (res.ok) {
            window.location.href = `/order/${resBody.id}`;
        }
    }
    catch (error) {
        console.log(error);
    } finally {
        submitButton.disabled = false;
    }
})