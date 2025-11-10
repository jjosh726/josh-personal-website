// MODEL
const prices = {
    shirtType: {
        teeShirt: 20,
        poloShirt: 25,
        buttonUp: 35,
        hoodie: 75
    },
    designType: {
        design1: 50,
        design2: 70,
        design3: 45,
        design4: 50,
        design5: 60,
        design6: 30,
    },
    embroidery: 10,
    logo: 25
}

const logoCheckbox = document.querySelector('.js-logo-checkbox');
const embroideryCheckbox = document.querySelector('.js-embroidery-checkbox');
const designSelect = document.querySelector('.js-design-select');


let orders = [];

let currentOrder = {
    id: null,
    shirtType: null,
    designType: null,
    embroidery: false,
    logo: false,
    discountApplied: false,
    priceBeforeDiscount: 0,
    total: 0
};

// VIEW
function calculateTotal () {
    currentOrder['designType'] = designSelect.value;
    
    let orderHTML = '';

    let shirtPrice = 0;
    let designPrice = 0;

    if (currentOrder.shirtType !== null) {
        shirtPrice = prices['shirtType'][currentOrder.shirtType];
    }

    if (currentOrder.designType !== null) {
        designPrice = prices['designType'][currentOrder.designType];
    }
    
    const logoPrice = logoCheckbox.checked ? prices.logo : 0
    const embroideryPrice = embroideryCheckbox.checked ? prices.embroidery : 0

    currentOrder.total = shirtPrice + designPrice + logoPrice + embroideryPrice;
    currentOrder.priceBeforeDiscount = currentOrder.total;

    orderHTML = `
        <h1>Your Current Order:</h1>
        
        <div class="receipt-line">
            <div class="side-text">Shirt Type:</div>
            <div class="main-info-text">${currentOrder['shirtType'] ? `${currentOrder['shirtType']}` : 'None Selected Yet'}</div>
            <div class="price-text">${formatPrice(shirtPrice)}</div>
        </div>

        <div class="receipt-line">
            <div class="side-text">Selected Design:</div>
            <div class="main-info-text">${currentOrder['designType'] ?  `${currentOrder['designType']}` : 'None Selected Yet'}</div>
            <div class="price-text">${formatPrice(designPrice)}</div>
        </div>
        
        <div class="receipt-line">
            <div class="side-text">Contains Logo:</div>
            <div class="main-info-text">${currentOrder['logo'] ? 'Yes' : 'No' }</div>
            <div class="price-text">${formatPrice(logoPrice)}</div>
        </div>

        <div class="receipt-line">
            <div class="side-text">Contains Embroidery:</div>
            <div class="main-info-text">${currentOrder['embroidery'] ? 'Yes' : 'No' }</div>
            <div class="price-text">${formatPrice(embroideryPrice)}</div>
        </div>

        <hr>
        <button class="apply-discount-button js-apply-discount-button">Order over RM150.00, Apply 10% Discount Now!</button>

        <div class="total-line">
            <h1>Current Order Total:</h1>
            <div class="price-text">${formatPrice(currentOrder.total)}</div>
        </div>
    `
    
    document.querySelector('.js-current-order-receipt').innerHTML = orderHTML;

    const applyDiscountButton = document.querySelector('.js-apply-discount-button');

    if (currentOrder.total > 150) {
        applyDiscountButton.style.display = 'block';
        alert('Order has exceeded RM150.00. \n Discount is Available, click the \'Apply Discount\' button to apply. Thank you.')

        applyDiscountButton.addEventListener('click', () => {
            currentOrder['discountApplied'] = true;
            let discount = currentOrder.total * 0.1;

            currentOrder.total -= discount;
            
            applyDiscountButton.style.display = 'none';
            document.querySelector('.js-current-order-receipt').innerHTML += `
                <div class="receipt-line">
                    <div class="side-text">Discount Applied:</div>
                    <div class="main-info-text">${currentOrder['discountApplied'] ? 'Yes' : 'No' }</div>
                    <div class="price-text">- ${formatPrice(discount)}</div>
                </div>

                <hr>

                <div class="total-line">
                    <h1>Final Total:</h1>
                    <div class="price-text">${formatPrice(currentOrder.total)}</div>
                </div>
            `;
            
            const receiptContainer = document.querySelector('.js-current-order-receipt');

            receiptContainer.classList.add('background-animation');
            receiptContainer.scrollTop = receiptContainer.scrollHeight;

            setTimeout(() => {
                receiptContainer.classList.remove('background-animation');
            }, 2000)
        })
    } else {
        applyDiscountButton.style.display = 'none';
    }
}

function totalPayment(currentOrder) {
    orders.push(currentOrder);

    let totalPayment = 0;
    let orderTableHTML = '';

    orders.forEach((order) => {
        const {id, shirtType, designType, logo, embroidery, discountApplied, priceBeforeDiscount, total} = order;

        totalPayment += total;
        orderTableHTML += `
            <tr>
                <td>${id}</td>
                <td>${shirtType}</td>
                <td>${designType}</td>

                <td>
                ${logo 
                    ? `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>` 
                    : `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>`}
                </td>

                <td>
                ${embroidery 
                    ? `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M382-240 154-468l57-57 171 171 367-367  57 57-424 424Z"/></svg>` 
                    : `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>`}
                </td>

                <td>
                ${discountApplied 
                    ? `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>` 
                    : `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>`}
                </td>
                
                <td>${formatPrice(priceBeforeDiscount)}</td>
                <td>${formatPrice(total)}</td>
            </tr>
        `;
    })

    document.querySelector('tbody').innerHTML = orderTableHTML;
    document.querySelector('.js-please-pay-total').innerHTML = `Please Pay: ${formatPrice(totalPayment)}`;
}

function formatPrice(price) {
    return `RM ${price.toFixed(2)}`
}

function changeBackgrounds() {
    const tableContainer = document.querySelector('.table-container');
    const tableElement = document.querySelector('table');
    const receiptContainer = document.querySelector('.js-current-order-receipt');

    tableElement.classList.add('background-animation');
    receiptContainer.classList.add('background-animation');

    tableContainer.scrollTop = tableElement.scrollHeight;
    receiptContainer.scrollTop = receiptContainer.scrollHeight;

    setTimeout(() => {
        tableElement.classList.remove('background-animation');
        receiptContainer.classList.remove('background-animation');
    }, 2000)
}

calculateTotal();

// CONTROLLER
document.querySelectorAll('.js-shirt-radio')
    .forEach((radio) => {
        radio.addEventListener('change', () => {
            if (radio.checked === true) {
                currentOrder['shirtType'] = radio.value;
                calculateTotal();
            }
        })
    })

logoCheckbox.addEventListener('change', () => {
    currentOrder['logo'] = logoCheckbox.checked;
    calculateTotal();
})

embroideryCheckbox.addEventListener('change', () => {
    currentOrder['embroidery'] = embroideryCheckbox.checked;
    calculateTotal();
})

designSelect.addEventListener('change', () => {
    calculateTotal();
})

document.querySelector('.js-payment-button')
    .addEventListener('click', () => {
        if (currentOrder.designType === null || currentOrder.shirtType === null) {
            alert(`
                ${currentOrder.designType === null ? '[Design Type]': ''} ${currentOrder.shirtType === null ? '[Shirt Type]': ''}
                required. Please try again.
                `)
        } else {
            alert('Thank you for your purchase.')
            currentOrder.id = crypto.randomUUID();
            totalPayment(currentOrder);

            changeBackgrounds();

            // reset current order
            currentOrder = {
                shirtType: null,
                designType: null,
                embroidery: false,
                logo: false,
                discountApplied: false,
                priceBeforeDiscount: 0,
                total: 0
            };

            // reset all inputs
            logoCheckbox.checked = false;
            embroideryCheckbox.checked = false;

            document.querySelectorAll('.js-shirt-radio')
                .forEach((radio) => {
                    radio.checked = false;
                })
            
            calculateTotal();
        }
    })