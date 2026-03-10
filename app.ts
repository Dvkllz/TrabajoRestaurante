class Order {
    private id: number;
    private description: string;
    private price: number;
    private status: string; 

    constructor(id: number, description: string, price: number) {
        this.id = id;
        this.description = description;
        this.price = price;
        this.status = 'Requested';
    }

    getId(): number { return this.id; }
    getDescription(): string { return this.description; }
    getPrice(): number { return this.price; }
    getStatus(): string { return this.status; }

    setStatus(newStatus: string): void {
        this.status = newStatus;
    }
}

class Restaurant {
    private orders: Order[] = [];

    findOrder(id: number): number {
        for (let i = 0; i < this.orders.length; i++) {
            if (this.orders[i].getId() === id) {
                return i;
            }
        }
        return -1;
    }

    requestOrder(order: Order): void {
        this.orders.push(order);
    }

    prepareOrder(id: number): void {
        const index = this.findOrder(id);
        if (index !== -1) {
            this.orders[index].setStatus('In Preparation');
        } else {
            console.error('Order not found');
        }
    }

    serveOrder(id: number): void {
        const index = this.findOrder(id);
        if (index !== -1) {
            this.orders[index].setStatus('Served');
        }
    }

    payOrder(id: number): void {
        const index = this.findOrder(id);
        if (index !== -1) {
            this.orders[index].setStatus('Paid');
        }
    }

    listOrders(): Order[] {
        return this.orders;
    }
}

const myRestaurant = new Restaurant();
let idCounter = 1;

function updateInterface() {
    const tbody = document.getElementById('orders-table') as HTMLTableSectionElement;
    tbody.innerHTML = '';
    
    const orders = myRestaurant.listOrders();
    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.getId()}</td>
            <td>${order.getDescription()}</td>
            <td>$${order.getPrice()}</td>
            <td><strong>${order.getStatus()}</strong></td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById('btn-request')?.addEventListener('click', () => {
    const desc = (document.getElementById('input-desc') as HTMLInputElement).value;
    const price = parseFloat((document.getElementById('input-price') as HTMLInputElement).value);
    
    if (desc && !isNaN(price)) {
        myRestaurant.requestOrder(new Order(idCounter++, desc, price));
        updateInterface();
    }
});

function getId(): number {
    return parseInt((document.getElementById('input-id') as HTMLInputElement).value);
}

document.getElementById('btn-cook')?.addEventListener('click', () => {
    myRestaurant.prepareOrder(getId());
    updateInterface();
});

document.getElementById('btn-serve')?.addEventListener('click', () => {
    myRestaurant.serveOrder(getId());
    updateInterface();
});

document.getElementById('btn-pay')?.addEventListener('click', () => {
    myRestaurant.payOrder(getId());
    updateInterface();
});