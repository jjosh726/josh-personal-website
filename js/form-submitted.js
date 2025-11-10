const params = new URLSearchParams(window.location.search);
const paramsObject = Object.fromEntries(params);

function renderDetails() {
    let infoRecievedHTML;
    const { studentID, name, gender, favouriteModule, notes } = paramsObject;

    infoRecievedHTML = `
        <div class="info-container">
            <div class="info-title">Student ID:</div>
            <div class="info-text">${studentID}</div>
        </div>

        <div class="info-container">
            <div class="info-title">Name:</div>
            <div class="info-text">${name}</div>
        </div>

        <div class="info-container">
            <div class="info-title">Gender:</div>
            <div class="info-text">${gender}</div>
        </div>

        ${ favouriteModule 
            ? 
            `<div class="info-container">
                <div class="info-title">Favourite Module:</div>
                <div class="info-text">${favouriteModule}</div>
            </div>`
            : ''}

        ${ notes 
            ? 
            `<div class="info-container">
                <div class="info-title">Extra Notes:</div>
                <div class="info-text">${notes}</div>
            </div>`
            : ''}
    `;

    document.querySelector('.js-info-recieved').innerHTML = infoRecievedHTML;
}

renderDetails();