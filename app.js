var _a, _b, _c, _d;
var Order = /** @class */ (function () {
    function Order(id, description, price) {
        this.id = id;
        this.description = description;
        this.price = price;
        this.status = 'Requested';
    }
    Order.prototype.getId = function () { return this.id; };
    Order.prototype.getDescription = function () { return this.description; };
    Order.prototype.getPrice = function () { return this.price; };
    Order.prototype.getStatus = function () { return this.status; };
    Order.prototype.setStatus = function (newStatus) {
        this.status = newStatus;
    };
    return Order;
}());
var Restaurant = /** @class */ (function () {
    function Restaurant() {
        this.orders = [];
    }
    Restaurant.prototype.findOrder = function (id) {
        for (var i = 0; i < this.orders.length; i++) {
            if (this.orders[i].getId() === id) {
                return i;
            }
        }
        return -1;
    };
    Restaurant.prototype.requestOrder = function (order) {
        this.orders.push(order);
    };
    Restaurant.prototype.prepareOrder = function (id) {
        var index = this.findOrder(id);
        if (index !== -1) {
            this.orders[index].setStatus('In Preparation');
        }
        else {
            console.error('Order not found');
        }
    };
    Restaurant.prototype.serveOrder = function (id) {
        var index = this.findOrder(id);
        if (index !== -1) {
            this.orders[index].setStatus('Served');
        }
    };
    Restaurant.prototype.payOrder = function (id) {
        var index = this.findOrder(id);
        if (index !== -1) {
            this.orders[index].setStatus('Paid');
        }
    };
    Restaurant.prototype.listOrders = function () {
        return this.orders;
    };
    return Restaurant;
}());
var myRestaurant = new Restaurant();
var idCounter = 1;
function updateInterface() {
    var tbody = document.getElementById('orders-table');
    tbody.innerHTML = '';
    var orders = myRestaurant.listOrders();
    orders.forEach(function (order) {
        var row = document.createElement('tr');
        row.innerHTML = "\n            <td>".concat(order.getId(), "</td>\n            <td>").concat(order.getDescription(), "</td>\n            <td>$").concat(order.getPrice(), "</td>\n            <td><strong>").concat(order.getStatus(), "</strong></td>\n        ");
        tbody.appendChild(row);
    });
}
(_a = document.getElementById('btn-request')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', function () {
    var desc = document.getElementById('input-desc').value;
    var price = parseFloat(document.getElementById('input-price').value);
    if (desc && !isNaN(price)) {
        myRestaurant.requestOrder(new Order(idCounter++, desc, price));
        updateInterface();
    }
});
function getId() {
    return parseInt(document.getElementById('input-id').value);
}
(_b = document.getElementById('btn-cook')) === null || _b === void 0 ? void 0 : _b.addEventListener('click', function () {
    myRestaurant.prepareOrder(getId());
    updateInterface();
});
(_c = document.getElementById('btn-serve')) === null || _c === void 0 ? void 0 : _c.addEventListener('click', function () {
    myRestaurant.serveOrder(getId());
    updateInterface();
});
(_d = document.getElementById('btn-pay')) === null || _d === void 0 ? void 0 : _d.addEventListener('click', function () {
    myRestaurant.payOrder(getId());
    updateInterface();
});
