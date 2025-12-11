// Order Management System for Namrata's Cafe

class OrderSystem {
    constructor() {
        this.orders = [];
        this.init();
    }

    init() {
        // Load orders from localStorage
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
            this.orders = JSON.parse(savedOrders);
        }
    }

    // Place new order
    placeOrder(orderData) {
        if (!auth.isLoggedIn()) {
            return { success: false, message: 'Please login to place an order' };
        }

        const user = auth.getCurrentUser();

        const order = {
            id: Date.now(),
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            items: orderData.items,
            total: orderData.total,
            deliveryAddress: orderData.deliveryAddress,
            phone: orderData.phone,
            orderType: orderData.orderType, // 'delivery' or 'pickup'
            paymentMethod: orderData.paymentMethod,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        this.orders.push(order);
        this.saveOrders();

        return { success: true, message: 'Order placed successfully!', orderId: order.id };
    }

    // Get user orders
    getUserOrders(userId) {
        return this.orders.filter(order => order.userId === userId);
    }

    // Get order by ID
    getOrderById(orderId) {
        return this.orders.find(order => order.id === orderId);
    }

    // Update order status
    updateOrderStatus(orderId, status) {
        const order = this.orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            this.saveOrders();
            return { success: true, message: 'Order status updated' };
        }
        return { success: false, message: 'Order not found' };
    }

    // Save orders to localStorage
    saveOrders() {
        localStorage.setItem('orders', JSON.stringify(this.orders));
    }

    // Get order status display
    getStatusDisplay(status) {
        const statusMap = {
            'pending': { text: 'Pending', color: '#F39C12' },
            'confirmed': { text: 'Confirmed', color: '#3498DB' },
            'preparing': { text: 'Preparing', color: '#9B59B6' },
            'ready': { text: 'Ready', color: '#27AE60' },
            'delivered': { text: 'Delivered', color: '#27AE60' },
            'cancelled': { text: 'Cancelled', color: '#E74C3C' }
        };
        return statusMap[status] || statusMap['pending'];
    }
}

// Create global order system instance
const orderSystem = new OrderSystem();
