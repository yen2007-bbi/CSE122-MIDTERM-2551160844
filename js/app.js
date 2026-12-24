// Bài thi CSE122: viết JavaScript tại đây.
// Bài thi CSE122: viết JavaScript tại đây.
const products = [
    { name: "Cà phê sữa đá", price: 35000, image: "assets/images/item-01.jpg", quantity: 0 },
    { name: "Matcha Latte", price: 55000, image: "assets/images/item-02.jpg", quantity: 0 },
    { name: "Bánh Tiramisu", price: 65000, image: "assets/images/item-03.jpg", quantity: 0 }
];

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
        products[index].quantity++;
        render();
    });
});

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}

function render() {
    let rows = "";
    let count = 0;
    let total = 0;

    products.forEach(function (product, index) {
        if (product.quantity > 0) {
            const money = product.price * product.quantity;
            count += product.quantity;
            total += money;

            rows += `
                <tr>
                    <td><img src="${product.image}" alt="${product.name}" width="40"> ${product.name}</td>
                    <td>${formatMoney(product.price)}</td>
                    <td>
                        <button type="button" class="btn btn-sm minus" data-index="${index}">−</button>
                        ${product.quantity}
                        <button type="button" class="btn btn-sm plus" data-index="${index}">+</button>
                    </td>
                    <td>${formatMoney(money)}</td>
                    <td><button type="button" class="btn btn-sm text-danger remove" data-index="${index}">Xóa</button></td>
                </tr>
            `;
        }
    });

    document.getElementById("cart-body").innerHTML = rows;
    document.getElementById("cart-count").textContent = count;
    document.getElementById("cart-total").textContent = formatMoney(total);
}

document.getElementById("cart-body").addEventListener("click", function (event) {
    const button = event.target;
    const index = button.dataset.index;

    if (index === undefined) return;

    if (button.classList.contains("plus")) {
        products[index].quantity++;
    }
    if (button.classList.contains("minus") && products[index].quantity > 1) {
        products[index].quantity--;
    }
    if (button.classList.contains("remove")) {
        products[index].quantity = 0;
    }

    render();
});

document.getElementById("clear-cart").addEventListener("click", function () {
    products.forEach(function (product) {
        product.quantity = 0;
    });
    render();
});

document.getElementById("order-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("form-message");
const hasItem = products.some(function (product) {
        return product.quantity > 0;
    });

    let error = "";

    if (name === "") {
        error = "Vui lòng nhập họ và tên.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error = "Email không hợp lệ.";
    } else if (!/^\d{10}$/.test(phone)) {
        error = "Số điện thoại phải gồm 10 chữ số.";
    } else if (!hasItem) {
        error = "Giỏ hàng đang trống.";
    }

    if (error !== "") {
        message.textContent = error;
        message.className = "text-danger";
    } else {
        message.textContent = "Đặt hàng thành công!";
        message.className = "text-success";
    }
});