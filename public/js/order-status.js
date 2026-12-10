fetchStatus();

function updateSteps(status) {
    const steps = document.querySelector('.steps').children;
    for (const step of steps) {
        const elementOrdinal = Number(step.dataset.ordinal);
        if (elementOrdinal < status.ordinal) {
            step.classList.add('steps__item--done');
            step.classList.remove('steps__item--current');
        } else if (elementOrdinal === status.ordinal) {
            step.classList.add('steps__item--current');
            step.classList.remove('steps__item--done');
        } else if (elementOrdinal > status.ordinal) {
            step.classList.remove('steps__item--done');
            step.classList.remove('steps__item--current');
        }
    }
}

async function fetchStatus() {
    const orderId = window.location.pathname.split('/').at(-1);

    try {
        const res = await fetch(`/api/orders/status/${orderId}`);
        if (res.ok) {
            const resBody = await res.json();

            const status = resBody.status;
            const queLengthP = document.getElementById('queue-length');
            const estimatedTimeP = document.getElementById('estimated-time');

            document.getElementById('status-header').textContent = status.header;
            queLengthP.textContent = `${resBody.queueLength}`;
            estimatedTimeP.textContent = `${resBody.estimatedTime} min`;
            updateSteps(status);

            if (status.key === 'ready') {
                document.querySelector('.status').classList.add('status--ready');
                return;
            }
        }
        setTimeout(fetchStatus, 5000);
    } catch (error) {
        console.log(error);
        setTimeout(fetchStatus, 5000);
    }
}